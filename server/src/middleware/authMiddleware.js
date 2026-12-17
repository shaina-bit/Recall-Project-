// src/middleware/authMiddleware.js
// ---------------------------------------------------------------
// Simple API‑token authentication.
// The token is stored in the environment variable API_TOKEN.
// ---------------------------------------------------------------

module.exports = (req, res, next) => {
  // 1️⃣ Read the token from the request header
  const token = req.header("x-api-token");

  // 2️⃣ If the header is missing or the token does not match the env value → 401
  if (!token || token !== process.env.API_TOKEN) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized – missing or invalid API token",
    });
  }

  // 3️⃣ Token is valid → continue to the next middleware / controller
  next();
};
