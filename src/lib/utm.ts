const UTM_STORAGE_KEY = "zm_utms";

export interface UtmValues {
  utmSource: string;
  utmCampaign: string;
}

export function captureAndGetUtms(): UtmValues {
  if (typeof window === "undefined") {
    return { utmSource: "", utmCampaign: "" };
  }

  let stored: UtmValues = { utmSource: "", utmCampaign: "" };
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UtmValues>;
      stored = {
        utmSource: String(parsed.utmSource ?? "").slice(0, 80),
        utmCampaign: String(parsed.utmCampaign ?? "").slice(0, 100),
      };
    }
  } catch {}

  try {
    const params = new URLSearchParams(window.location.search);
    const urlSource = (params.get("utm_source") || "").trim().slice(0, 80);
    const urlCampaign = (params.get("utm_campaign") || "").trim().slice(0, 100);
    if (urlSource || urlCampaign) {
      stored = {
        utmSource: urlSource || stored.utmSource,
        utmCampaign: urlCampaign || stored.utmCampaign,
      };
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
    }
  } catch {}

  return stored;
}
