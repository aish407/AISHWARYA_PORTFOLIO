import { readFileSync, writeFileSync } from 'node:fs';
import { db } from '../server/db.js';

const [action,file]=process.argv.slice(2);
if(action==='export' && file) {
  const profile=JSON.parse(db.prepare('SELECT data FROM profile WHERE id=1').get().data);
  const projects=db.prepare('SELECT data FROM projects ORDER BY position,id').all().map(row=>JSON.parse(row.data));
  writeFileSync(file,JSON.stringify({profile,projects},null,2)+'\n');
  console.log('Content exported to '+file);
} else if(action==='import' && file) {
  const {profile,projects}=JSON.parse(readFileSync(file,'utf8'));
  const strings=(value,keys)=>value && keys.every(k=>typeof value[k]==='string' && value[k].length);
  if(!strings(profile,['name','role','availability','intro','about']) ||
     !Array.isArray(profile.headline) || !profile.headline.length || !profile.headline.every(v=>typeof v==='string') ||
     !Array.isArray(profile.skills) || !profile.skills.every(s=>strings(s,['name','group'])) ||
     !Array.isArray(projects) || !projects.every(p=>strings(p,['slug','title','category','art','description','details']) &&
       /^[a-z0-9-]+$/.test(p.slug) && ['orbit','forma','pulse','crowd','urban','cache','mobility','data','sync','wellbeing','recycle'].includes(p.art) &&
       (!p.url || (typeof p.url==='string' && /^https:\/\//.test(p.url))) &&
       Array.isArray(p.stack) && p.stack.every(s=>typeof s==='string')) ||
     new Set(projects.map(p=>p.slug)).size!==projects.length) throw new Error('Invalid content structure.');
  db.exec('BEGIN');
  try {
    db.prepare('UPDATE profile SET data=? WHERE id=1').run(JSON.stringify(profile));
    db.exec('DELETE FROM projects');
    const insert=db.prepare('INSERT INTO projects (slug,data,position) VALUES (?,?,?)');
    projects.forEach((p,i)=>insert.run(p.slug,JSON.stringify(p),i));
    db.exec('COMMIT');
    console.log('Content imported.');
  } catch(err) { db.exec('ROLLBACK'); throw err; }
} else {
  console.log('Usage: npm run content -- export content.json | import content.json');
  process.exitCode=1;
}
