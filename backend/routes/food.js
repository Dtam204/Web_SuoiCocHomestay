
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { auth, adminOnly } = require("../middleware/auth");

router.post("/", auth, (req, res) => {
  const { name, phone, menus, quantity, note } = req.body;

  if (!menus || menus.length === 0) {
    return res.status(400).json({ success: false, message: "Chọn ít nhất 1 món." });
  }

  const menusStr = JSON.stringify(menus);

  const sql = `
    INSERT INTO foods 
    (user_id, name, phone, menus, quantity, note, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'pending', NOW())
  `;

  db.query(sql, [req.user.id, name, phone, menusStr, quantity, note], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: err.message });

    res.json({
      success: true,
      message: "Đặt món thành công!",
      id: result.insertId
    });
  });
});

router.get("/all", auth, adminOnly, (req, res) => {
  db.query("SELECT * FROM foods ORDER BY created_at DESC", (err, rows) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    res.json(rows);
  });
});


router.get("/my", auth, (req, res) => {
  db.query(
    "SELECT * FROM foods WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(500).json({ success: false, message: err.message });
      res.json(rows);
    }
  );
});


router.put("/cancel/:id", auth, (req, res) => {
  db.query(
    "UPDATE foods SET status = 'cancelled' WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: "Đơn không tồn tại." });
      }

      res.json({ success: true, message: "Hủy món thành công!" });
    }
  );
});


router.delete("/:id", auth, adminOnly, (req, res) => {
  db.query(
    "DELETE FROM foods WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: "Đơn không tồn tại." });
      }

      res.json({ success: true, message: "Xóa đơn món thành công!" });
    }
  );
});

module.exports = router;
