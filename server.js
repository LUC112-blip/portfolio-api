require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// GET /api/projets
app.get('/api/projets', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM projets ORDER BY date_creation DESC');
  res.json(rows);
});

// POST /api/messages
app.post('/api/messages', async (req, res) => {
  const { nom, email, message } = req.body;
  await pool.execute(
    'INSERT INTO messages (nom, email, message) VALUES (?, ?, ?)',
    [nom, email, message]
  );
  res.json({ success: true });
});

// Télécharger CV (optionnel)
app.get('/api/download/cv', (req, res) => {
  const file = `${__dirname}/cv.pdf`;
  res.download(file);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 API lancée sur http://localhost:${PORT}`);
});