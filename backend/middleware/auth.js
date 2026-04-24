const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 1. header se token lena
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    // 2. Bearer TOKEN → TOKEN nikaalna
    const token = header.split(" ")[1];

    // 3. token verify
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    // 4. user info attach
    req.user = decoded;

    // 5. next route pe bhejo
    next();

  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

module.exports = authMiddleware;