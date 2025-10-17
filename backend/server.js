import express from "express";
import cors from "cors";
import { getConnection, sql } from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

// API lấy dữ liệu
app.get("/api/drivers", async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT * FROM taixe");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

// API đăng nhập
app.post("/api/login", async (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password)
    return res.status(400).json({ success: false, message: "Thiếu thông tin đăng nhập" });

  try {
    const pool = await getConnection();

    // 1️⃣ Kiểm tra tài khoản
    const result = await pool
      .request()
      .input("username", sql.VarChar, username)
      .input("password", sql.VarChar, password)
      .query(`
        SELECT * FROM taikhoan
        WHERE username = @username AND password_hash = @password
      `);

    if (result.recordset.length === 0) {
      return res.json({ success: false, message: "Sai tài khoản hoặc mật khẩu" });
    }

    const user = result.recordset[0];

    // 2️⃣ Nếu là tài xế → lấy thêm thông tin từ bảng taixe
    let driverInfo = null;
    if (user.role === "driver") {
      const driverResult = await pool
        .request()
        .input("taikhoan_id", sql.Int, user.taikhoan_id)
        .query(`
          SELECT * FROM taixe WHERE taikhoan_id = @taikhoan_id
        `);
      if (driverResult.recordset.length > 0) {
        driverInfo = driverResult.recordset[0];
      }
    }

    res.json({
      success: true,
      role: user.role,
      userId: user.taikhoan_id,
      username: user.username,
      driver: driverInfo, // 👈 gửi về thêm thông tin tài xế nếu có
    });
  } catch (err) {
    console.error("Lỗi đăng nhập:", err);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
});
app.listen(5000, () => {
  console.log("🚍 Backend đang chạy tại http://localhost:5000");
});
