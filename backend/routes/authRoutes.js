const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const router = express.Router();
require('dotenv').config();

router.post('/register', async (req, res) => {
  const { email, password, username } = req.body;
  if (!email || !password || !username)
    return res.status(400).send({ message: 'Email, password và username bắt buộc' });

  const hashed = await bcrypt.hash(password, 10);
  db.query('INSERT INTO users (email, password, username) VALUES (?, ?, ?)',
    [email, hashed, username],
    (err, result) => {
      if (err) return res.status(500).send({ message: err.message });
      res.send({ message: 'Đăng ký thành công' });
    });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email=?', [email], async (err, results) => {
    if (err) return res.status(500).send({ message: err.message });
    if (results.length === 0) return res.status(400).send({ message: 'Email chưa đăng ký' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).send({ message: 'Sai mật khẩu' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.send({
      token,
      user: { id: user.id, email: user.email, name: user.username, role: user.role } // đổi username => name để profile hiển thị
    });
  });
});

module.exports = router;
