// Banco SQLite nativo do Node.js (sem dependências externas).
// Requer Node.js 22.5 ou superior, que inclui o módulo node:sqlite.
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const db = new DatabaseSync(path.join(__dirname, 'banco.db'));
db.exec('PRAGMA foreign_keys = ON;');

async function run(sql, params = []) {
  const result = db.prepare(sql).run(...params);
  return { id: Number(result.lastInsertRowid || 0), changes: Number(result.changes || 0) };
}
async function all(sql, params = []) {
  return db.prepare(sql).all(...params).map(row => ({ ...row }));
}
async function get(sql, params = []) {
  const row = db.prepare(sql).get(...params);
  return row ? { ...row } : undefined;
}
async function init() {
  const schema = fs.readFileSync(path.join(__dirname, 'sql', 'schema.sql'), 'utf8');
  db.exec(schema);
  const count = await get('SELECT COUNT(*) AS n FROM servicos');
  if (!count.n) db.exec(fs.readFileSync(path.join(__dirname, 'sql', 'seed.sql'), 'utf8'));
}
module.exports = { db, run, all, get, init };
