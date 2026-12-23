// Checks shared by the form endpoints in app/api/*. Server only.

import "server-only";

/* Requests per visitor (by IP) in a time window. Kept in memory, so it's a
   first line of defence: each server instance counts on its own. */
const hits = new Map();

export const isRateLimited = (key, { limit, windowMs }) => {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Forget old visitors now and then
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (!times.some((t) => now - t < windowMs)) hits.delete(k);
    }
  }
  return recent.length > limit;
};

export const clientIp = (request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

/** Only accept form posts sent from this site's own pages */
export const isSameOrigin = (request) => {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
};

/** Read a small JSON body; null if it's too big or not JSON */
export const readJson = async (request, maxBytes = 20000) => {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > maxBytes) return null;
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

/**
 * Cloudflare Turnstile: confirm the form's "I'm human" token. Without
 * TURNSTILE_SECRET_KEY (local development) the check is skipped.
 */
export const verifyTurnstile = async (token, ip) => {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token || typeof token !== "string") return false;

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body },
    );
    const data = await res.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
};

export const json = (body, status = 200) => Response.json(body, { status });
