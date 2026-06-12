require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
// Serve static frontend files (the HTML, CSS, JS) from the current directory
app.use(express.static(__dirname));

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hiddenhive',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test DB Connection
pool.getConnection()
  .then((conn) => {
    console.log('✅ Connected to MySQL database');
    conn.release();
  })
  .catch((err) => {
    console.error('❌ Could not connect to MySQL. Did you run setup_db.js? Error:', err.message);
  });

// --- API ENDPOINTS ---

// GET all approved places (for the interactive map)
app.get('/api/places', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM places WHERE status = 'approved' ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all places (for admin dashboard)
app.get('/api/admin/places', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM places ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST a new place (community submission)
app.post('/api/places', async (req, res) => {
  const { name, city, category, description, submitter, lat, lng } = req.body;
  try {
    const query = `
      INSERT INTO places (name, city, category, description, submitter, lat, lng, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `;
    const [result] = await pool.query(query, [name, city, category, description, submitter || 'Anonymous', lat || null, lng || null]);
    res.status(201).json({ id: result.insertId, message: 'Place submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// POST bulk check place statuses (for user notifications)
app.post('/api/places/check-status', async (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.json([]);
  }
  
  try {
    const placeholders = ids.map(() => '?').join(',');
    const query = `SELECT id, name, status FROM places WHERE id IN (${placeholders})`;
    const [rows] = await pool.query(query, ids);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// PUT update a place status (approve/reject for admin)
app.put('/api/admin/places/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  
  try {
    await pool.query('UPDATE places SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: `Place ${id} updated to ${status}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- AI PROXY ENDPOINTS (Security: Hiding API Key from Client) ---

// Proxy for AI Itinerary Planner
app.post('/api/ai/generate-itinerary', async (req, res) => {
  const { prompt } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) return res.status(500).json({ error: "Gemini API Key missing on server." });

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      { contents: [{ parts: [{ text: prompt }] }] },
      { headers: { 'Content-Type': 'application/json' } }
    );
    res.json(response.data);
  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to generate itinerary. " + (error.response?.data?.error?.message || error.message) });
  }
});

// Proxy for AI Landmark Scanner
app.post('/api/ai/scan-landmark', async (req, res) => {
  const { prompt, mimeType, base64Data } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) return res.status(500).json({ error: "Gemini API Key missing on server." });

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [
            { text: prompt },
            { inlineData: { mimeType, data: base64Data } }
          ]
        }]
      },
      { headers: { 'Content-Type': 'application/json' } }
    );
    res.json(response.data);
  } catch (error) {
    console.error("AI Scanner Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to scan landmark. " + (error.response?.data?.error?.message || error.message) });
  }
});

// DELETE a place (for admin)
app.delete('/api/admin/places/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM places WHERE id = ?', [id]);
    res.json({ message: 'Place deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Server
app.listen(port, () => {
  console.log(`\n🚀 Server is running!`);
  console.log(`🌍 View your website at: http://localhost:${port}`);
  console.log(`🗺️ View your new map at: http://localhost:${port}/map.html\n`);
});
