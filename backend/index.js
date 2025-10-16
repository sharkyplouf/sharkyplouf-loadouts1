const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/api/items', (req, res) => {
  const rows = db.prepare('SELECT * FROM items').all();
  res.json(rows);
});

app.get('/api/loadouts', (req, res) => {
  const rows = db.prepare('SELECT * FROM loadouts ORDER BY id DESC').all();
  rows.forEach(r => {
    r.tools = r.tools ? JSON.parse(r.tools) : [];
    r.consumables = r.consumables ? JSON.parse(r.consumables) : [];
    r.traits = r.traits ? JSON.parse(r.traits) : [];
  });
  res.json(rows);
});

app.get('/api/loadouts/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM loadouts WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Non trouvé' });
  row.tools = row.tools ? JSON.parse(row.tools) : [];
  row.consumables = row.consumables ? JSON.parse(row.consumables) : [];
  row.traits = row.traits ? JSON.parse(row.traits) : [];
  res.json(row);
});

app.post('/api/loadouts', (req, res) => {
  const { name, author, main_weapon, secondary_weapon, tools, consumables, traits } = req.body;
  if (!name || !author) return res.status(400).json({ error: 'name et author requis' });
  const stmt = db.prepare(`INSERT INTO loadouts (name, author, main_weapon, secondary_weapon, tools, consumables, traits, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`);
  const info = stmt.run(
    name,
    author,
    main_weapon || '',
    secondary_weapon || '',
    JSON.stringify(tools || []),
    JSON.stringify(consumables || []),
    JSON.stringify(traits || [])
  );
  const created = db.prepare('SELECT * FROM loadouts WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(created);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Backend démarré sur http://localhost:' + PORT));
