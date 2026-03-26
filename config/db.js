const mysql = require('mysql2');

// Setting koneksi ke database MySQL 
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'apb_api_db'
});

// Coba hubungin ke databasenya
connection.connect((err) => {
  if (err) {
    console.error('Waduh, gagal konek ke database nih:', err);
    return;
  }
  console.log('Mantap! Udah konek ke database MySQL.');
});

module.exports = connection;

