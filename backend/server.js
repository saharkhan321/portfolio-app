// server.js
// Backend for the portfolio contact form — works locally AND on Railway

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ===== Connect to MySQL =====
const db = mysql.createConnection({
  host: process.env.MYSQLHOST || 'localhost',
  user: process.env.MYSQLUSER || 'root',
  password: process.env.MYSQLPASSWORD || 'root',
  database: process.env.MYSQLDATABASE || 'portfolio_db',
  port: process.env.MYSQLPORT || 3306
});

db.connect((err) => {
  if (err) {
    console.log('❌ Could not connect to MySQL:', err.message);
  } else {
    console.log('✅ Connected to MySQL database!');
  }
});

// Auto-create the messages table
db.query(
  `CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  (err) => {
    if (err) console.log('❌ Table creation error:', err.message);
    else console.log('✅ Messages table is ready');
  }
);

// ===== Routes =====

app.get('/', (req, res) => {
  res.send('✅ Portfolio backend is running.');
});

// Save a new contact message
app.post('https://portfolio-app-production-4f42.up.railway.app/messages', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.query(
    'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, name, email, message });
    }
  );
});

// (Optional) View all messages you've received — like a mini inbox
app.get('/messages', (req, res) => {
  db.query('SELECT * FROM messages ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ===== Start server =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});