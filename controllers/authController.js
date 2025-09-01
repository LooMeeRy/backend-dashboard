// controllers/authController.js
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ฟังก์ชันสำหรับล็อกอิน
exports.login = async (req, res) => {
  const { username, password } = req.body;

  // 1. ตรวจสอบว่ามีผู้ใช้งานนี้ในระบบหรือไม่
  const user = User.findByUsername(username);
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // 2. เปรียบเทียบรหัสผ่านที่กรอกเข้ามากับรหัสผ่านที่ถูกเข้ารหัสไว้
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // 3. สร้าง JWT Token เมื่อล็อกอินสำเร็จ
  // เราจะใช้ 'supersecretkey' เป็นรหัสลับสำหรับสร้างโทเคน
  // ***ในขั้นตอนต่อไปเราจะย้ายรหัสลับนี้ไปไว้ในไฟล์ .env
  const token = jwt.sign(
    { id: user.id },
    process.env._SEKEY, // แก้ไขตรงนี้
    { expiresIn: "1h" },
  );

  res.status(200).json({ token });
};
