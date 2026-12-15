export const errorHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error.";

  // Handle Prisma unique constraint violations
  if (err.code === "P2002") {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  // Handle Prisma record not found
  else if (err.code === "P2025") {
    statusCode = 404;
    message = "The requested record was not found.";
  }

  // Hide internal error details from clients
  if (statusCode >= 500) {
    message = "Internal server error.";
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};