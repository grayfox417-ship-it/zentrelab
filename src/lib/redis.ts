const FREE_MONTHLY_CMD_LIMIT = 500_000;

const KEY_PREFIX =
  (process.env.REDIS_KEY_PREFIX || "zlab")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "") || "zlab";

export function rk(suffix: string): string {
  return `${KEY_PREFIX}:${suffix}`;
}

export interface RedisQuotaSnapshot {
  commandsUsed: number;
  commandLimit: number;
  quotaPct: number;
  status: "ok" | "warning" | "critical";
  mode: "upstash" | "memory";
}

interface MemoryStore {
  kv: Map<string, string>;
  lists: Map<string, string[]>;
  sets: Map<string, Set<string>>;
  hashes: Map<string, Map<string, string>>;
  expiries: Map<string, number>;
  cmds: number;
}

const g = globalThis as typeof globalThis & { __zmMemStore?: MemoryStore };

function getMemory(): MemoryStore {
  if (!g.__zmMemStore) {
    g.__zmMemStore = {
      kv: new Map(),
      lists: new Map(),
      sets: new Map(),
      hashes: new Map(),
      expiries: new Map(),
      cmds: 0,
    };
  }
  return g.__zmMemStore;
}

function purgeExpired(store: MemoryStore): void {
  const now = Date.now();
  for (const [key, exp] of store.expiries.entries()) {
    if (exp <= now) {
      store.expiries.delete(key);
      store.kv.delete(key);
      store.sets.delete(key);
    }
  }
}

export function getRedisConfig(): { url: string; token: string } | null {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ""
  ).trim();
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    ""
  ).trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

export function isRedisConfigured(): boolean {
  return getRedisConfig() !== null;
}

export async function redisCmd<T = unknown>(
  args: (string | number)[],
  skipCount = false
): Promise<T | null> {
  const cfg = getRedisConfig();
  if (!cfg) {
    const store = getMemory();
    purgeExpired(store);
    if (!skipCount) store.cmds += 1;
    return null;
  }

  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!skipCount && args[0] !== "INCR") {
      fetch(`${cfg.url}/INCR/${encodeURIComponent(rk("redis_cmds"))}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${cfg.token}` },
        cache: "no-store",
      }).catch(() => {});
    }

    if (!res.ok) {
      console.error("[redis] HTTP error", res.status, args[0]);
      return null;
    }

    const json = (await res.json()) as { result?: T; error?: string };
    if (json.error) {
      console.error("[redis] cmd error", json.error, args[0]);
      return null;
    }
    return json.result ?? null;
  } catch (err) {
    console.error("[redis] request failed", err);
    return null;
  }
}

export async function getRedisQuotaSnapshot(): Promise<RedisQuotaSnapshot> {
  const cfg = getRedisConfig();
  if (!cfg) {
    const cmds = getMemory().cmds;
    const quotaPct = Math.min(100, Number(((cmds / FREE_MONTHLY_CMD_LIMIT) * 100).toFixed(2)));
    return {
      commandsUsed: cmds,
      commandLimit: FREE_MONTHLY_CMD_LIMIT,
      quotaPct,
      status: quotaPct >= 90 ? "critical" : quotaPct >= 75 ? "warning" : "ok",
      mode: "memory",
    };
  }

  const raw = await redisCmd<string | number>(["GET", rk("redis_cmds")], true);
  const cmds = Number(raw ?? 0);
  const quotaPct = Math.min(100, Number(((cmds / FREE_MONTHLY_CMD_LIMIT) * 100).toFixed(2)));
  return {
    commandsUsed: Number.isFinite(cmds) ? cmds : 0,
    commandLimit: FREE_MONTHLY_CMD_LIMIT,
    quotaPct,
    status: quotaPct >= 90 ? "critical" : quotaPct >= 75 ? "warning" : "ok",
    mode: "upstash",
  };
}

export async function memFallbackGet<T>(fn: (store: MemoryStore) => T): Promise<T> {
  const store = getMemory();
  purgeExpired(store);
  store.cmds += 1;
  return fn(store);
}

export async function kvGet(key: string): Promise<string | null> {
  if (isRedisConfigured()) {
    return (await redisCmd<string>(["GET", key])) ?? null;
  }
  return memFallbackGet((s) => s.kv.get(key) ?? null);
}

export async function kvSet(key: string, value: string, ttlSeconds?: number): Promise<void> {
  if (isRedisConfigured()) {
    if (ttlSeconds && ttlSeconds > 0) {
      await redisCmd(["SET", key, value, "EX", ttlSeconds]);
    } else {
      await redisCmd(["SET", key, value]);
    }
    return;
  }
  await memFallbackGet((s) => {
    s.kv.set(key, value);
    if (ttlSeconds && ttlSeconds > 0) {
      s.expiries.set(key, Date.now() + ttlSeconds * 1000);
    } else {
      s.expiries.delete(key);
    }
  });
}

export async function kvDel(key: string): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["DEL", key]);
    return;
  }
  await memFallbackGet((s) => {
    s.kv.delete(key);
    s.sets.delete(key);
    s.lists.delete(key);
    s.hashes.delete(key);
    s.expiries.delete(key);
  });
}

export async function listPushCap(key: string, value: string, maxItems = 200): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["LPUSH", key, value]);
    await redisCmd(["LTRIM", key, 0, maxItems - 1]);
    return;
  }
  await memFallbackGet((s) => {
    const arr = s.lists.get(key) ?? [];
    arr.unshift(value);
    if (arr.length > maxItems) arr.length = maxItems;
    s.lists.set(key, arr);
  });
}

export async function listRead(key: string, maxItems = 100): Promise<string[]> {
  if (isRedisConfigured()) {
    const res = await redisCmd<string[]>(["LRANGE", key, 0, maxItems - 1]);
    return Array.isArray(res) ? res : [];
  }
  return memFallbackGet((s) => (s.lists.get(key) ?? []).slice(0, maxItems));
}

export async function setAdd(key: string, member: string): Promise<boolean> {
  if (isRedisConfigured()) {
    const res = await redisCmd<number>(["SADD", key, member]);
    return res === 1;
  }
  return memFallbackGet((s) => {
    const set = s.sets.get(key) ?? new Set<string>();
    const existed = set.has(member);
    set.add(member);
    s.sets.set(key, set);
    return !existed;
  });
}

export async function setRemove(key: string, member: string): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["SREM", key, member]);
    return;
  }
  await memFallbackGet((s) => {
    s.sets.get(key)?.delete(member);
  });
}

export async function setMembers(key: string): Promise<string[]> {
  if (isRedisConfigured()) {
    const res = await redisCmd<string[]>(["SMEMBERS", key]);
    return Array.isArray(res) ? res : [];
  }
  return memFallbackGet((s) => Array.from(s.sets.get(key) ?? []));
}

export async function hashIncr(key: string, field: string, by = 1): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["HINCRBY", key, field, by]);
    return;
  }
  await memFallbackGet((s) => {
    const map = s.hashes.get(key) ?? new Map<string, string>();
    const next = Number(map.get(field) ?? 0) + by;
    map.set(field, String(next));
    s.hashes.set(key, map);
  });
}

export async function hashGet(key: string, field: string): Promise<string | null> {
  if (isRedisConfigured()) {
    return (await redisCmd<string>(["HGET", key, field])) ?? null;
  }
  return memFallbackGet((s) => s.hashes.get(key)?.get(field) ?? null);
}

export async function hashSet(key: string, field: string, value: string): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["HSET", key, field, value]);
    return;
  }
  await memFallbackGet((s) => {
    const map = s.hashes.get(key) ?? new Map<string, string>();
    map.set(field, value);
    s.hashes.set(key, map);
  });
}

export async function hashDel(key: string, field: string): Promise<void> {
  if (isRedisConfigured()) {
    await redisCmd(["HDEL", key, field]);
    return;
  }
  await memFallbackGet((s) => {
    s.hashes.get(key)?.delete(field);
  });
}

export async function hashGetAll(key: string): Promise<Record<string, string>> {
  if (isRedisConfigured()) {
    const res = await redisCmd<string[]>(["HGETALL", key]);
    const out: Record<string, string> = {};
    if (Array.isArray(res)) {
      for (let i = 0; i < res.length; i += 2) {
        out[res[i]] = res[i + 1] ?? "";
      }
    }
    return out;
  }
  return memFallbackGet((s) => {
    const out: Record<string, string> = {};
    const map = s.hashes.get(key);
    if (map) {
      for (const [k, v] of map.entries()) out[k] = v;
    }
    return out;
  });
}

export async function setClearCommandsForReset(): Promise<void> {
  if (!isRedisConfigured()) return;
  await redisCmd([
    "DEL",
    rk("events"),
    rk("route_views"),
    rk("heatmap_clicks"),
    rk("funnel_counts"),
  ]);
}
