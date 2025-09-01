// controllers/websiteController.js
const Website = require("../models/Website");

// GET /api/websites - ดึงข้อมูลเว็บไซต์ทั้งหมด
exports.getAllWebsites = async (req, res) => {
  try {
    const websites = await Website.find();
    res.status(200).json(websites);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// GET /api/websites/:id - ดึงข้อมูลเว็บไซต์ตาม ID
exports.getWebsiteById = async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);
    if (!website) {
      return res.status(404).json({ message: "Website not found" });
    }
    res.status(200).json(website);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// POST /api/websites - เพิ่มเว็บไซต์ใหม่
exports.addWebsite = async (req, res) => {
  const { name, url } = req.body;
  try {
    const newWebsite = new Website({
      name,
      url,
    });

    const website = await newWebsite.save();
    res.status(201).json(website);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
