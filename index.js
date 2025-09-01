// index.js
require("dotenv").config();

const express = require("express");
const app = express();
const connectDB = require("./config/db"); // เพิ่มบรรทัดนี้
const PORT = process.env.PORT || 3000;

// เชื่อมต่อฐานข้อมูล
connectDB(); // เพิ่มบรรทัดนี้

// นำเข้า Controller และ Middleware
const authController = require("./controllers/authController");
const authMiddleware = require("./middleware/authMiddleware");
const websiteRoutes = require("./routes/websiteRoutes");

// Middleware สำหรับการรับข้อมูลในรูปแบบ JSON
app.use(express.json());

// Route สำหรับการล็อกอิน
app.post("/api/auth/login", authController.login);

// เชื่อมโยง Website Routes
app.use("/api/websites", websiteRoutes);

// เริ่มต้นเซิร์ฟเวอร์
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
