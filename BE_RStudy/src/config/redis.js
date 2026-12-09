const Redis = require("ioredis");

const url = (process.env.REDIS_URL || "").trim();
const enabled = url.length > 0;

const prefix = `roadstudy:${process.env.REDIS_KEY_ENV || process.env.NODE_ENV || "dev"}`;
const key = (...parts) => [prefix, ...parts].join(":");

let client = null;
let lastErrorLogAt = 0;

if (enabled) {
  client = new Redis(url, {
    connectTimeout: Number(process.env.REDIS_CONNECT_TIMEOUT_MS) || 2000,
    commandTimeout: Number(process.env.REDIS_COMMAND_TIMEOUT_MS) || 300,
    enableOfflineQueue: false,
    maxRetriesPerRequest: 1,
    retryStrategy: (times) => Math.min(times * 200, 5000),
  });
  client.on("error", (err) => {
    const now = Date.now();
    if (now - lastErrorLogAt > 30000) {
      lastErrorLogAt = now;
      console.error("Redis lỗi:", err.code || err.message);
    }
  });
  client.on("ready", () => console.log("Redis đã sẵn sàng"));
}

const isEnabled = () => enabled;
const isReady = () => enabled && client.status === "ready";

const checkHealth = async () => {
  if (!enabled) return "disabled";
  if (!isReady()) return "down";
  try {
    return (await client.ping()) === "PONG" ? "ok" : "down";
  } catch {
    return "down";
  }
};

const close = async () => {
  if (!enabled || client.status === "end") return;
  try {
    await client.quit();
  } catch {
    client.disconnect();
  }
};

module.exports = { client, key, isEnabled, isReady, checkHealth, close };
