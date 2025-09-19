require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const { Pool } = require('pg');

const app = express();
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

// Postgres pool
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Basic health route
app.get('/api/health', (req, res) => res.json({ success: true, env: process.env.NODE_ENV }));


// Example: simple test that queries DB version (optional)
app.get('/api/db-version', async (req, res) => {
  try {
    const r = await pool.query('SELECT version()');
    res.json({ db: r.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// ✅ Register route
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // TODO: Save to DB — for now just mock
  res.status(201).json({
    message: "User registered successfully",
    user: { name, email },
  });
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
