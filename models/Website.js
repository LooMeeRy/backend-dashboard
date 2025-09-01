// models/Website.js
const mongoose = require("mongoose");

const WebsiteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  // เราอาจจะเพิ่มฟิลด์อื่นๆ ในอนาคต เช่น ข้อมูลสถิติ, วันที่เพิ่ม เป็นต้น
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Website", WebsiteSchema);
