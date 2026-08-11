const formatZodIssues = (issues = []) =>
  issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
    code: issue.code,
  }));

export const errorMiddleware = (error, req, res, next) => {
  const statusCode = error?.statusCode || 500;
  const isOperationalError =
    statusCode < 500 && (Boolean(error?.isOperational) || Boolean(error?.statusCode));

  if (statusCode >= 500) {
    console.error("API Error:", error);
  }

  if (error?.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: formatZodIssues(error.issues),
    });
  }

  if (error?.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "Duplicate data detected",
    });
  }

  if (error?.code === "23503") {
    return res.status(400).json({
      success: false,
      message: "Operation violates a database relationship",
    });
  }

  if (isOperationalError) {
    return res.status(statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
