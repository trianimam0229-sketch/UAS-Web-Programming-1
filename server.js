const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Pastikan folder 'uploads' tersedia otomatis
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

app.use(cors());
app.use(express.json());
// Membuka akses folder uploads agar gambar bisa dibaca browser
app.use('/uploads', express.static('uploads'));

// Konfigurasi Multer (Penyimpanan Media)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'db_trian_cms'
});

db.connect((err) => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// [READ]
app.get('/api/articles', (req, res) => {
    db.query('SELECT * FROM articles ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// [CREATE] dengan Upload Media
app.post('/api/articles', upload.single('image'), (req, res) => {
    const { title, author, category, content, date } = req.body;
    const image = req.file ? req.file.filename : null;

    const sql = 'INSERT INTO articles (title, author, category, content, date, image) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [title, author, category, content, date, image], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Artikel & Media berhasil ditambahkan!', id: result.insertId });
    });
});

// [UPDATE]
app.put('/api/articles/:id', upload.single('image'), (req, res) => {
    const { title, author, category, content } = req.body;
    const id = req.params.id;
    
    let sql = 'UPDATE articles SET title=?, author=?, category=?, content=?';
    let params = [title, author, category, content];

    if (req.file) {
        sql += ', image=?';
        params.push(req.file.filename);
    }

    sql += ' WHERE id=?';
    params.push(id);

    db.query(sql, params, (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Artikel berhasil diupdate!' });
    });
});

// [DELETE]
app.delete('/api/articles/:id', (req, res) => {
    db.query('DELETE FROM articles WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Artikel berhasil dihapus!' });
    });
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});