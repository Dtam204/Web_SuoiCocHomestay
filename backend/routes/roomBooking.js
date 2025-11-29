const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { auth, adminOnly } = require("../middleware/auth");


router.post("/", auth, (req, res) => {
  const {
    room_name,
    room_type,
    price,
    checkin_date,
    checkout_date,
    customer_name,
    customer_email,
    customer_phone,
    guest_count,
    special_request,
  } = req.body;

  if (
    !room_name ||
    !room_type ||
    !price ||
    !checkin_date ||
    !checkout_date ||
    !customer_name ||
    !customer_email ||
    !customer_phone
  ) {
    return res.status(400).send({ message: "Thiếu dữ liệu đặt phòng!" });
  }

  const sql = `
    INSERT INTO room_bookings 
    (user_id, room_name, room_type, price, checkin_date, checkout_date,
     customer_name, customer_email, customer_phone, guest_count, special_request,
     status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())
  `;

  const values = [
    req.user.id,
    room_name,
    room_type,
    price,
    checkin_date,
    checkout_date,
    customer_name,
    customer_email,
    customer_phone,
    guest_count,
    special_request || "",
  ];

  db.query(sql, values, (err) => {
    if (err) return res.status(500).send({ message: err.message });
    res.send({ message: "Đặt phòng thành công!" });
  });
});


router.get("/booked-rooms", (req, res) => {
  db.query(
    "SELECT room_name FROM room_bookings WHERE status = 'pending' OR status = 'confirmed'",
    (err, rows) => {
      if (err) return res.status(500).send({ message: err.message });

      const booked = rows.map((r) => r.room_name);
      res.send(booked);
    }
  );
});


router.get("/all", auth, adminOnly, (req, res) => {
  db.query(
    "SELECT * FROM room_bookings ORDER BY created_at DESC",
    (err, rows) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send(rows);
    }
  );
});


router.get("/my", auth, (req, res) => {
  db.query(
    "SELECT * FROM room_bookings WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send(rows);
    }
  );
});


router.put("/cancel/:id", auth, (req, res) => {
  db.query(
    "UPDATE room_bookings SET status = 'cancelled' WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send({ message: "Hủy phòng thành công!" });
    }
  );
});


router.delete("/:id", auth, adminOnly, (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM room_bookings WHERE id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).send({ message: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).send({ message: "Booking không tồn tại!" });
      }

      res.send({ message: "Xoá booking thành công!" });
    }
  );
});

module.exports = router;
