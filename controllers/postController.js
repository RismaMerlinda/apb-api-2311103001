const db = require('../config/db');

// Ambil semua daftar resep yang udah diposting
exports.getAllPosts = (req, res) => {
  const query = `
    SELECT posts.*, users.name AS author_name 
    FROM posts 
    LEFT JOIN users ON posts.user_id = users.id
    ORDER BY posts.id DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Buat nambahin resep baru
exports.createPost = (req, res) => {
  const { title, content, user_id } = req.body;

  // Cek dulu, datanya udah lengkap belum?
  if (!title || !content || !user_id) {
    return res.status(400).json({ error: 'Judul, isi, sama User ID wajib diisi ya!' });
  }

  const query = 'INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)';
  db.query(query, [title, content, user_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, title, content, user_id });
  });
};

// Ambil detail satu resep aja pake ID resepnya
exports.getPostById = (req, res) => {
  const { id } = req.params;
  
  const query = 'SELECT * FROM posts WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Resepnya nggak ketemu, nih.' });
    res.json(results[0]);
  });
};

// Buat hapus resep berdasarkan ID
exports.deletePost = (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM posts WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Gagal hapus, resep nggak ada.' });
    res.json({ message: 'Resep udah berhasil dihapus!' });
  });
};

// Update data resep (edit-edit dikit)
exports.updatePost = (req, res) => {
  const { id } = req.params;
  const { title, content, user_id } = req.body;

  if (!title || !content || !user_id) {
    return res.status(400).json({ error: 'Lengkapin dulu datanya: judul, isi, sama User ID.' });
  }

  const query = 'UPDATE posts SET title = ?, content = ?, user_id = ? WHERE id = ?';
  db.query(query, [title, content, user_id, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Resep nggak ketemu buat di-update.' });
    res.json({ id: parseInt(id), title, content, user_id });
  });
};

// Cari semua resep buatan satu user tertentu
exports.getPostsByUser = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT posts.*, users.name AS author_name 
    FROM posts 
    LEFT JOIN users ON posts.user_id = users.id 
    WHERE posts.user_id = ?
    ORDER BY posts.id DESC
  `;
  db.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

