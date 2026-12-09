const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const { formatResponse } = require("../utils/response");
const { RedisFallbackStore } = require("../utils/rateLimitStore");

const MESSAGE = "Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút";

const buildLimiter = ({ name, ...options }) =>
  rateLimit({
    windowMs: 60 * 1000,
    store: new RedisFallbackStore({ name }),
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json(formatResponse(false, null, MESSAGE)),
    ...options,
  });

const authIpLimiter = buildLimiter({ name: "auth-ip", limit: 60 });

const authCredentialLimiter = buildLimiter({
  name: "auth-credential",
  limit: 10,
  keyGenerator: (req) => `${ipKeyGenerator(req.ip)}:${String(req.body?.email ?? "").toLowerCase()}`,
});

const contentWriteLimiter = buildLimiter({
  name: "content-write",
  limit: 10,
  keyGenerator: (req) => req.user.id,
});

module.exports = { authIpLimiter, authCredentialLimiter, contentWriteLimiter };
