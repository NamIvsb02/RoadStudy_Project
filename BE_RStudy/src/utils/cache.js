const crypto = require("crypto");
const redis = require("../config/redis");

const TTL_SECONDS = Number(process.env.CACHE_TTL_SECONDS) || 60;
const VERSION_KEY = () => redis.key("cache", "version");

const inflight = new Map();
let bumpPending = false;

const stats = { hit: 0, miss: 0, error: 0, bump: 0 };

const jitter = (seconds) => Math.max(1, Math.round(seconds * (0.8 + Math.random() * 0.4)));

const hashParams = (params) => {
  const sorted = Object.keys(params || {})
    .sort()
    .reduce((acc, k) => ((acc[k] = params[k]), acc), {});
  return crypto.createHash("sha1").update(JSON.stringify(sorted)).digest("hex").slice(0, 20);
};

const readVersion = async () => {
  if (bumpPending) {
    await client().incr(VERSION_KEY());
    bumpPending = false;
  }
  return (await client().get(VERSION_KEY())) || "0";
};
const client = () => redis.client;

const getOrSet = async (name, params, loader, ttl = TTL_SECONDS) => {
  if (!redis.isReady()) return loader();

  let dataKey;
  try {
    dataKey = redis.key("cache", name, await readVersion(), hashParams(params));
    const cached = await client().get(dataKey);
    if (cached !== null) {
      stats.hit++;
      return JSON.parse(cached);
    }
  } catch {
    stats.error++;
    return loader();
  }

  stats.miss++;
  if (inflight.has(dataKey)) return inflight.get(dataKey);
  const loading = (async () => {
    const value = await loader();
    client()
      .set(dataKey, JSON.stringify(value), "EX", jitter(ttl))
      .catch(() => {
        stats.error++;
      });
    return value;
  })().finally(() => inflight.delete(dataKey));
  inflight.set(dataKey, loading);
  return loading;
};

const bump = async () => {
  if (!redis.isEnabled()) return;
  stats.bump++;
  if (!redis.isReady()) {
    bumpPending = true;
    return;
  }
  try {
    await client().incr(VERSION_KEY());
  } catch {
    bumpPending = true;
  }
};

module.exports = { getOrSet, bump, stats, hashParams };
