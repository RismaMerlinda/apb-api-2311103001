const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// Ambil semua data resep
router.get('/', postController.getAllPosts);

// Buat remem resep baru
router.post('/', postController.createPost);

// Liat detail satu resep berdasarkan ID
router.get('/:id', postController.getPostById);

// Hapus resep
router.delete('/:id', postController.deletePost);

// Update data resep yang udah ada
router.put('/:id', postController.updatePost);

// Liat semua resep buatan satu user tertentu
router.get('/user/:id', postController.getPostsByUser);

module.exports = router;

