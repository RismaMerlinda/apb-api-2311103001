const db = require('../config/db');

// Ambil semua daftar user yang terdaftar
exports.getAllUsers = (req, res) => {
  const query = 'SELECT * FROM users';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Buat nambahin user baru (koki baru nih)
exports.createUser = (req, res) => {
  const { name, email } = req.body;

  // Nama sama email jangan sampe kosong ya
  if (!name || !email) {
    return res.status(400).json({ error: 'Nama sama email wajib diisi, gais.' });
  }

  const query = 'INSERT INTO users (name, email) VALUES (?, ?)';
  db.query(query, [name, email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, name, email });
  });
};

// Update data user (kalo ada yang mau ganti nama/email)
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Lengkapin dulu datanya, nama sama email wajib ada.' });
  }

  const query = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
  db.query(query, [name, email, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Usernya nggak ketemu buat di-update.' });
    res.json({ id: parseInt(id), name, email });
  });
};

// Hapus user dari database (sedih deh dia keluar)
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM users WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Gagal hapus, user nggak kedaftar.' });
    res.json({ message: 'User udah berhasil dihapus dari sistem!' });
  });
};

