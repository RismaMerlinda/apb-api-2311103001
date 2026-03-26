const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Ambil semua daftar user
router.get('/', userController.getAllUsers);

// Tambah user baru ke sistem
router.post('/', userController.createUser);

// Update info user (edit nama/email)
router.put('/:id', userController.updateUser);

// Hapus user dari sistem
router.delete('/:id', userController.deleteUser);

module.exports = router;

