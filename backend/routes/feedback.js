const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { auth, adminOnly } = require("../middleware/auth");

router.post("/", (req, res) => {
  const { name, email, message, userId } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Vui lòng nhập đầy đủ thông tin.",
    });
  }

  const sql = `
    INSERT INTO feedbacks (user_id, name, email, message)
    VALUES (?, ?, ?, ?)
  `;

  const params = [userId || null, name, email, message];

  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("Lỗi khi lưu feedback:", err);
      return res.status(500).json({
        success: false,
        message: "Lỗi server!",
      });
    }

    return res.json({
      success: true,
      message: "Cảm ơn bạn! Feedback đã được gửi.",
      id: result.insertId,
    });
  });
});

router.get("/", auth, adminOnly, (req, res) => {
  const sql = `SELECT * FROM feedbacks ORDER BY created_at DESC`;

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("Lỗi truy xuất feedback:", err);
      return res.status(500).json({
        success: false,
        message: "Không thể lấy danh sách feedback.",
      });
    }

    return res.json({
      success: true,
      data: rows,
    });
  });
});

router.delete("/:id", auth, adminOnly, (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM feedbacks WHERE id = ?`;

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Lỗi khi xóa feedback:", err);
      return res.status(500).json({
        success: false,
        message: "Không thể xóa feedback.",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Feedback không tồn tại.",
      });
    }

    return res.json({
      success: true,
      message: "Đã xóa feedback thành công!",
    });
  });
});

module.exports = router;
