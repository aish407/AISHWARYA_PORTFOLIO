import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { curatedProfile, curatedProjects } from './curated.js';

const path = process.env.PORTFOLIO_DB || fileURLToPath(new URL('./data/portfolio.sqlite', import.meta.url));
if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
export const db = new DatabaseSync(path);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS profile (id INTEGER PRIMARY KEY, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, data TEXT NOT NULL, position INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
    message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY);
`);

if (!db.prepare('SELECT id FROM profile WHERE id=1').get()) {
  db.exec('BEGIN');
  try {
    db.prepare('INSERT INTO profile (id,data) VALUES (1,?)').run(JSON.stringify(curatedProfile));
    const insert = db.prepare('INSERT INTO projects (slug,data,position) VALUES (?,?,?)');
    curatedProjects.forEach((p,i)=>insert.run(p.slug,JSON.stringify(p),i));
    db.prepare('INSERT INTO migrations (name) VALUES (?)').run('ai-portfolio-v1');
    db.exec('COMMIT');
  } catch (err) { db.exec('ROLLBACK'); throw err; }
}

// Upgrade the original sample portfolio once. Preserve custom projects and messages.
if (!db.prepare('SELECT name FROM migrations WHERE name=?').get('ai-portfolio-v1')) {
  db.exec('BEGIN');
  try {
    const row=db.prepare('SELECT data FROM profile WHERE id=1').get();
    const old=JSON.parse(row.data);
    const profile=old.name==='Aishwarya' && old.intro?.startsWith('I’m Aishwarya, a creative developer')
      ? curatedProfile : { ...old, ...curatedProfile };
    db.prepare('UPDATE profile SET data=? WHERE id=1').run(JSON.stringify(profile));
    const samples={'orbit-analytics':'Orbit Analytics','forma-studio':'Forma Studio','pulse-workspace':'Pulse Workspace'};
    const remove=db.prepare('DELETE FROM projects WHERE slug=?');
    for (const [slug,title] of Object.entries(samples)) {
      const item=db.prepare('SELECT data FROM projects WHERE slug=?').get(slug);
      if(item && JSON.parse(item.data).title===title) remove.run(slug);
    }
    const insert=db.prepare('INSERT OR IGNORE INTO projects (slug,data,position) VALUES (?,?,?)');
    curatedProjects.forEach((p,i)=>insert.run(p.slug,JSON.stringify(p),i));
    db.prepare('INSERT INTO migrations (name) VALUES (?)').run('ai-portfolio-v1');
    db.exec('COMMIT');
  } catch (err) { db.exec('ROLLBACK'); throw err; }
}
