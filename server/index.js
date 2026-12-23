import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use((req,res,next)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  next();
});
const decode = row => row ? JSON.parse(row.data) : null;
app.get('/api/health', (_req,res)=>res.json({ ok: true }));
app.get('/api/profile', (_req,res)=>res.json(decode(db.prepare('SELECT data FROM profile WHERE id=1').get())));
app.get('/api/projects', (_req,res)=>res.json(db.prepare('SELECT data FROM projects ORDER BY position,id').all().map(decode)));
app.get('/api/projects/:slug', (req,res)=>{
  const project=decode(db.prepare('SELECT data FROM projects WHERE slug=?').get(req.params.slug));
  if (!project) return res.status(404).json({ error: 'Project not found.' });
  res.json(project);
});
const attempts = new Map();
app.post('/api/messages', (req,res)=>{
  const now=Date.now(), key=req.ip, windowMs=60_000;
  for (const [ip,entry] of attempts) if (now-entry.start>windowMs) attempts.delete(ip);
  const entry=attempts.get(key) || { start: now, count: 0 };
  if (entry.count>=5) return res.status(429).json({ error: 'Please try again in a minute.' });
  entry.count++; attempts.set(key,entry);
  const { name, email, message }=req.body || {};
  if (![name,email,message].every(v=>typeof v==='string') ||
      name.trim().length<2 || name.trim().length>100 ||
      email.trim().length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length<10 || message.trim().length>5000) {
    return res.status(400).json({ error: 'Enter a name, valid email, and a message of 10–5000 characters.' });
  }
  db.prepare('INSERT INTO messages (name,email,message) VALUES (?,?,?)').run(name.trim(),email.trim(),message.trim());
  res.status(201).json({ ok: true });
});
app.use('/api', (_req,res)=>res.status(404).json({ error: 'Endpoint not found.' }));
const dist=fileURLToPath(new URL('../dist',import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('/{*path}', (_req,res)=>res.sendFile(dist+'/index.html'));
}
app.use((err,_req,res,_next)=>{
  if (err.type==='entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
  if (err.type==='entity.too.large') return res.status(413).json({ error: 'Request too large.' });
  console.error(err);
  res.status(500).json({ error: 'An unexpected error occurred.' });
});
const port=Number(process.env.PORT || 3001);
app.listen(port, ()=>console.log(`Portfolio API listening on http://localhost:${port}`));
