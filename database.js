const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

async function dbInit() {
  const db = await open({
    filename: path.join(__dirname, 'jarvis_system.db'),
    driver: sqlite3.Database
  });

  // Create tables
  await db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      done INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      day_index INTEGER NOT NULL,
      completed INTEGER DEFAULT 0,
      UNIQUE(name, day_index)
    );

    CREATE TABLE IF NOT EXISTS chat_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp TEXT NOT NULL
    );
  `);

  // Seed default data if empty
  const todoCount = await db.get('SELECT COUNT(*) as count FROM todos');
  if (todoCount.count === 0) {
    const defaultTodos = [
      { text: "Refactor router intent parsing scripts", done: 0 },
      { text: "Audit network credentials config files", done: 1 },
      { text: "Study quantized model embeddings parameters", done: 0 }
    ];
    for (const t of defaultTodos) {
      await db.run('INSERT INTO todos (text, done) VALUES (?, ?)', [t.text, t.done]);
    }
    console.log('Seeded default todos database.');
  }

  const habitCount = await db.get('SELECT COUNT(*) as count FROM habits');
  if (habitCount.count === 0) {
    const habits = ["Workout", "Read AI", "Drink Water", "Clean Code"];
    for (const h of habits) {
      for (let day = 0; day < 7; day++) {
        // Randomly check some habits for demo appearance
        const isDone = Math.random() > 0.5 ? 1 : 0;
        await db.run('INSERT INTO habits (name, day_index, completed) VALUES (?, ?, ?)', [h, day, isDone]);
      }
    }
    console.log('Seeded default habits database.');
  }

  const chatCount = await db.get('SELECT COUNT(*) as count FROM chat_history');
  if (chatCount.count === 0) {
    await db.run('INSERT INTO chat_history (sender, message, timestamp) VALUES (?, ?, ?)', [
      'SYSTEM CORE', 
      'Jarvis Multi-Agent core loaded. Standby for queries...', 
      new Date().toLocaleTimeString()
    ]);
    console.log('Seeded initial system chat log.');
  }

  return db;
}

module.exports = { dbInit };
