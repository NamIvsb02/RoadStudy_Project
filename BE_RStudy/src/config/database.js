const { PrismaClient } = require("@prisma/client");
const cache = require("../utils/cache");

const setParam = (url, key, value) => {
  const pattern = new RegExp(`([?&])${key}=[^&]*`);
  if (pattern.test(url)) return url.replace(pattern, `$1${key}=${value}`);
  return `${url}${url.includes("?") ? "&" : "?"}${key}=${value}`;
};

const buildDatasourceUrl = (url = process.env.DATABASE_URL) => {
  if (!url) return url;
  const limit = Number(process.env.DB_CONNECTION_LIMIT);
  const timeout = Number(process.env.DB_POOL_TIMEOUT);
  let result = url;
  if (Number.isInteger(limit) && limit > 0) result = setParam(result, "connection_limit", limit);
  if (Number.isInteger(timeout) && timeout > 0) result = setParam(result, "pool_timeout", timeout);
  return result;
};

const client = new PrismaClient({
  datasourceUrl: buildDatasourceUrl(),
  transactionOptions: { maxWait: 10000, timeout: 15000 },
});

const WRITE_OPERATIONS = new Set(["create", "createMany", "createManyAndReturn", "update", "updateMany", "updateManyAndReturn", "upsert", "delete", "deleteMany"]);
const PUBLIC_MODELS = new Set(["Course", "Category", "Teacher", "Review"]);
const PUBLIC_ACCOUNT_FIELDS = ["fullName", "avatarUrl", "status"];
const affectsPublicData = (model, operation, args) => {
  if (PUBLIC_MODELS.has(model)) return true;
  if (model !== "Account") return false;
  if (operation === "delete" || operation === "deleteMany") return true;
  const data = args?.data || args?.update || {};
  return PUBLIC_ACCOUNT_FIELDS.some((field) => field in data);
};

const prisma = client.$extends({
  query: {
    $allModels: {
      async $allOperations({ model, operation, args, query }) {
        const result = await query(args);
        if (WRITE_OPERATIONS.has(operation) && affectsPublicData(model, operation, args)) await cache.bump();
        return result;
      },
    },
  },
});

module.exports = prisma;
module.exports.buildDatasourceUrl = buildDatasourceUrl;
