const express = require('express');
const db = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, (req, res) => {
  const {
    fullname,
    email,
    phone,
    request_types,
    arrival_date,
    guests,
    message
  } = req.body;

  const user_id = req.user.id;

  const request_type = Array.isArray(request_types)
    ? request_types.join(', ')
    : request_types || null;

  db.query(
    `INSERT INTO booking_requests
      (user_id, full_name, email, phone, request_type, date, guest_count, message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      fullname,
      email,
      phone,
      request_type,
      arrival_date,
      guests,
      message
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send({ message: 'Lỗi database', error: err });
      }
      res.send({ message: 'Đặt lịch thành công!' });
    }
  );
});


router.get('/my', auth, (req, res) => {
  const user_id = req.user.id;

  db.query(
    `SELECT * FROM booking_requests 
     WHERE user_id = ? 
     ORDER BY created_at DESC`,
    [user_id],
    (err, results) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send(results);
    }
  );
});


router.get('/all', auth, adminOnly, (req, res) => {
  db.query(
    `SELECT * FROM booking_requests ORDER BY created_at DESC`,
    (err, results) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send(results);
    }
  );
});


router.delete("/:id", auth, adminOnly, (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM booking_requests WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.error("Lỗi xóa booking request:", err);
        return res.status(500).send({ message: "Lỗi server khi xóa" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).send({ message: "Booking request không tồn tại" });
      }

      res.send({ message: "Xóa yêu cầu đặt lịch thành công!" });
    }
  );
});


module.exports = router;
