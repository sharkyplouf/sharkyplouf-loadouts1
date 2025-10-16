// db.js -- usage: node db.js --migrate
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const dbPath = path.join(__dirname, 'data', 'loadouts.db');
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
const db = new Database(dbPath);

if (process.argv.includes('--migrate')) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS loadouts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      author TEXT NOT NULL,
      main_weapon TEXT,
      secondary_weapon TEXT,
      tools TEXT,
      consumables TEXT,
      traits TEXT,
      created_at TEXT NOT NULL
    );
  `);

  const count = db.prepare('SELECT COUNT(*) as c FROM items').get().c;
  if (count === 0) {
    const insert = db.prepare('INSERT INTO items (name, category, icon) VALUES (?, ?, ?)');
    const demo = [
      ['Mosin-Nagant', 'weapon', ''],
      ['Repeater', 'weapon', ''],
      ['Dolch', 'weapon', ''],
      ['Dynamite', 'consumable', ''],
      ['Medkit', 'tool', ''],
      ['Résilience', 'trait', '']
    ];
    const tx = db.transaction((arr) => arr.forEach(i => insert.run(i[0], i[1], i[2])));
    tx(demo);
    console.log('Items de démonstration ajoutés.');
  }

  console.log('Migration terminée. DB prête: ' + dbPath);
  process.exit(0);
}

module.exports = db;
