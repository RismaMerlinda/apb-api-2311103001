const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

// Biar aplikasi bisa baca JSON sama data dari form
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Biar file-file di folder public (kayak index.html) bisa dibuka di browser
app.use(express.static(path.join(__dirname, 'public')));

// Import rute-rute yang udah dibuat buat user sama post
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');

// Daftarin rutenya ke aplikasi
app.use('/users', userRoutes);
app.use('/posts', postRoutes);

// Endpoint buat ngambil postingan per user (pake controller post)
const postController = require('./controllers/postController');
app.get('/userposts/:id', postController.getPostsByUser);

// Nyalain servernya, gais!
app.listen(port, () => {
  console.log(`Server jalan cuy di http://localhost:${port}`);
});

