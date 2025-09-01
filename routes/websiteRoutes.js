// routes/websiteRoutes.js
const express = require("express");
const router = express.Router();
const websiteController = require("../controllers/websiteController");
const authMiddleware = require("../middleware/authMiddleware");

// กำหนด Route สำหรับการจัดการเว็บไซต์ และใช้ middleware เพื่อป้องกัน
router.get("/", authMiddleware, websiteController.getAllWebsites);
router.get("/:id", authMiddleware, websiteController.getWebsiteById);
router.post("/", authMiddleware, websiteController.addWebsite);

module.exports = router;
