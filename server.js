const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store — resets whenever the server restarts. That's fine for a party trick.
let latest = null; // { word, number, ts }

app.post('/api/submit', (req, res) => {
  const { word, number } = req.body || {};
  if (!word || !number) {
    return res.status(400).json({ error: 'word and number are required' });
  }
  latest = { word: String(word).trim(), number: String(number).trim(), ts: Date.now() };
  res.json({ ok: true });
});

app.get('/api/latest', (req, res) => {
  res.json(latest || {});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Oracle listening on port ${PORT}`));
