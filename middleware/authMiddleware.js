// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // 1. ตรวจสอบว่ามี Token ส่งมาใน Header หรือไม่
  const token = req.header("x-auth-token");
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  // 2. ตรวจสอบ Token ว่าถูกต้องหรือไม่
  try {
    const decoded = jwt.verify(token, process.env._SEKEY);
    req.user = decoded.id;
    next(); // ถ้า Token ถูกต้อง ให้ไปทำงานใน Route ต่อไป
  } catch (e) {
    res.status(401).json({ message: "Token is not valid" });
  }
};
