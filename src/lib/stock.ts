import { STOCK_CONFIG, type PlanId } from "@/config/oferta";
import {
  isRedisConfigured,
  listPushCap,
  listRead,
  memFallbackGet,
  redisCmd,
  rk,
  setAdd,
  setMembers,
} from "./redis";

const CONFIRMED_SET_KEY = rk("stock:confirmed_ids");
const RESERVATIONS_PREFIX = `${rk("stock:res")}:`;
const ACTIVE_RES_ZSET = rk("stock:active_res");
const ORDERS_LIST_KEY = rk("orders");
const LEADS_LIST_KEY = rk("leads");

export interface StockSnapshot {
  stockCap: number;
  confirmedCount: number;
  activeReservations: number;
  available: number;
  lowStockAlert: boolean;
}

export interface ConfirmedSaleRecord {
  orderId: string;
  planId: PlanId;
  amountClp: number;
  buyerEmail: string;
  buyerName: string;
  status: string;
  createdAt: string;
  source: "web" | "webhook";
}

export interface LeadRecord {
  id: string;
  planId: PlanId;
  name: string;
  email: string;
  phone: string;
  business: string;
  summary: string;
  scopeAccepted: boolean;
  createdAt: string;
}

const RESERVE_LUA = `
local confirmedKey = KEYS[1]
local activeZset = KEYS[2]
local resKey = KEYS[3]
local now = tonumber(ARGV[1])
local ttl = tonumber(ARGV[2])
local cap = tonumber(ARGV[3])
local resId = ARGV[4]
local planId = ARGV[5]

redis.call('ZREMRANGEBYSCORE', activeZset, '-inf', now)
local confirmed = redis.call('SCARD', confirmedKey)
local active = redis.call('ZCARD', activeZset)

if (confirmed + active) >= cap then
  return 0
end

redis.call('ZADD', activeZset, now + ttl, resId)
redis.call('SET', resKey, planId, 'EX', ttl)
return 1
`;

export async function getStockSnapshot(): Promise<StockSnapshot> {
  const nowSec = Math.floor(Date.now() / 1000);
  let confirmedCount = 0;
  let activeReservations = 0;

  if (isRedisConfigured()) {
    await redisCmd(["ZREMRANGEBYSCORE", ACTIVE_RES_ZSET, "-inf", nowSec]);
    confirmedCount = Number((await redisCmd<number>(["SCARD", CONFIRMED_SET_KEY])) ?? 0);
    activeReservations = Number((await redisCmd<number>(["ZCARD", ACTIVE_RES_ZSET])) ?? 0);
  } else {
    const snap = await memFallbackGet((s) => {
      const confirmed = s.sets.get(CONFIRMED_SET_KEY)?.size ?? 0;
      let active = 0;
      for (const [key, exp] of s.expiries.entries()) {
        if (key.startsWith(RESERVATIONS_PREFIX) && exp > Date.now()) {
          active += 1;
        }
      }
      return { confirmed, active };
    });
    confirmedCount = snap.confirmed;
    activeReservations = snap.active;
  }

  const available = Math.max(0, STOCK_CONFIG.stockCap - confirmedCount - activeReservations);
  return {
    stockCap: STOCK_CONFIG.stockCap,
    confirmedCount,
    activeReservations,
    available,
    lowStockAlert: available <= STOCK_CONFIG.lowStockAlertThreshold,
  };
}

export async function reserveFounderSlot(
  reservationId: string,
  planId: PlanId
): Promise<boolean> {
  const nowSec = Math.floor(Date.now() / 1000);
  const ttl = STOCK_CONFIG.reservationTtlSeconds;

  if (isRedisConfigured()) {
    const res = await redisCmd<number>([
      "EVAL",
      RESERVE_LUA,
      3,
      CONFIRMED_SET_KEY,
      ACTIVE_RES_ZSET,
      `${RESERVATIONS_PREFIX}${reservationId}`,
      nowSec,
      ttl,
      STOCK_CONFIG.stockCap,
      reservationId,
      planId,
    ]);
    return res === 1;
  }

  return memFallbackGet((s) => {
    const confirmed = s.sets.get(CONFIRMED_SET_KEY)?.size ?? 0;
    let active = 0;
    for (const [key, exp] of s.expiries.entries()) {
      if (key.startsWith(RESERVATIONS_PREFIX) && exp > Date.now()) active += 1;
    }
    if (confirmed + active >= STOCK_CONFIG.stockCap) return false;
    s.kv.set(`${RESERVATIONS_PREFIX}${reservationId}`, planId);
    s.expiries.set(`${RESERVATIONS_PREFIX}${reservationId}`, Date.now() + ttl * 1000);
    return true;
  });
}

export async function releaseFounderSlot(reservationId: string): Promise<void> {
  if (!reservationId) return;
  if (isRedisConfigured()) {
    await redisCmd(["ZREM", ACTIVE_RES_ZSET, reservationId]);
    await redisCmd(["DEL", `${RESERVATIONS_PREFIX}${reservationId}`]);
    return;
  }
  await memFallbackGet((s) => {
    s.kv.delete(`${RESERVATIONS_PREFIX}${reservationId}`);
    s.expiries.delete(`${RESERVATIONS_PREFIX}${reservationId}`);
  });
}

export async function commitConfirmedSale(
  sale: Omit<ConfirmedSaleRecord, "createdAt"> & { reservationId?: string }
): Promise<{ alreadyCommitted: boolean; snapshot: StockSnapshot }> {
  const isNew = await setAdd(CONFIRMED_SET_KEY, sale.orderId);
  if (sale.reservationId) {
    await releaseFounderSlot(sale.reservationId);
  }
  if (isNew) {
    const record: ConfirmedSaleRecord = {
      orderId: sale.orderId,
      planId: sale.planId,
      amountClp: sale.amountClp,
      buyerEmail: sale.buyerEmail,
      buyerName: sale.buyerName,
      status: sale.status,
      source: sale.source,
      createdAt: new Date().toISOString(),
    };
    await listPushCap(ORDERS_LIST_KEY, JSON.stringify(record), 200);
  }
  const snapshot = await getStockSnapshot();
  return { alreadyCommitted: !isNew, snapshot };
}

export async function saveLeadRecord(lead: LeadRecord): Promise<void> {
  await listPushCap(LEADS_LIST_KEY, JSON.stringify(lead), 200);
}

export async function listOrders(limit = 50): Promise<ConfirmedSaleRecord[]> {
  const rows = await listRead(ORDERS_LIST_KEY, limit);
  return rows
    .map((r) => {
      try {
        return JSON.parse(r) as ConfirmedSaleRecord;
      } catch {
        return null;
      }
    })
    .filter((x): x is ConfirmedSaleRecord => x !== null);
}

export async function listLeads(limit = 50): Promise<LeadRecord[]> {
  const rows = await listRead(LEADS_LIST_KEY, limit);
  return rows
    .map((r) => {
      try {
        return JSON.parse(r) as LeadRecord;
      } catch {
        return null;
      }
    })
    .filter((x): x is LeadRecord => x !== null);
}

export async function listConfirmedOrderIds(): Promise<string[]> {
  return setMembers(CONFIRMED_SET_KEY);
}
