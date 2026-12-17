const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === "CastError") {
    // Only treat ObjectId casting errors as 400 "Invalid item ID"
    if (err.kind === "ObjectId" || err.path === "_id") {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }
    // Other CastErrors fall through to the generic 500 handler
    // to avoid hiding their actual cause
  }

  // MongoDB duplicate key error (e.g., unique index violation)
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate key error",
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

module.exports = errorHandler;