// models/User.js

// ในอนาคต โค้ดส่วนนี้จะทำการเชื่อมต่อกับฐานข้อมูลจริง
// แต่ตอนนี้เราจะจำลองข้อมูลผู้ใช้ไว้ใน Array เพื่อทดสอบระบบ
const users = [
  {
    id: 1,
    username: "admin",
    password: "$2b$10$B96qYmSqEZEW.zecU0WUu.TubqM6/oh7eXsEITQp9rDZH0OFq7q5a", // รหัสผ่านที่เข้ารหัสแล้วสำหรับ 'password123'
  },
];

// ฟังก์ชันสำหรับค้นหาผู้ใช้จากชื่อผู้ใช้
exports.findByUsername = (username) => {
  return users.find((user) => user.username === username);
};
