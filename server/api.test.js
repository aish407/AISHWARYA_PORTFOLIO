import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('portfolio API serves content and validates messages', async (t)=>{
  const port=31000+Math.floor(Math.random()*10000);
  const child=spawn(process.execPath,['server/index.js'],{
    env: { ...process.env, PORT: String(port), PORTFOLIO_DB: ':memory:' },
    stdio: ['ignore','pipe','pipe']
  });
  t.after(()=>child.kill());
  await Promise.race([
    once(child.stdout,'data'),
    once(child,'exit').then(([code])=>{throw new Error('Server exited: '+code);}),
    new Promise((_,reject)=>{const timer=setTimeout(()=>reject(new Error('Server startup timed out')),10000); timer.unref();})
  ]);
  const base='http://127.0.0.1:'+port+'/api';
  const get=path=>fetch(base+path);
  const post=body=>fetch(base+'/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  assert.equal((await get('/health')).status,200);
  const profile=await (await get('/profile')).json();
  assert.ok(profile.name && profile.skills.length);
  const projects=await (await get('/projects')).json();
  assert.ok(projects.length>0);
  assert.equal((await (await get('/projects/'+projects[0].slug)).json()).title,projects[0].title);
  assert.equal((await get('/projects/missing')).status,404);
  assert.equal((await post({name:'A',email:'bad',message:'short'})).status,400);
  assert.equal((await post({name:'Alex Smith',email:'alex@example.com',message:'Hello, I would like to collaborate.'})).status,201);
});
