const AppError = require("../utils/AppError");

const validate = (schema, source = "body") => {
  const middleware = (req, res, next) => {
    const result = schema.safeParse(req[source] ?? {});
    if (!result.success) {
      const message = result.error.issues.map((i) => (i.path.length > 0 ? `${i.path.join(".")}: ${i.message}` : i.message)).join("; ");
      return next(new AppError(message, 400));
    }
    req[source] = result.data;
    next();
  };
  middleware.apiDoc = { validate: { schema, source } };
  return middleware;
};

module.exports = validate;
