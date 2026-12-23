import { writeFileSync } from 'node:fs';

// An original, locally generated studio-lit tubular sculpture.
const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const mul = (a,k) => a.map(v=>v*k);
const dot = (a,b) => a.reduce((s,v,i)=>s+v*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => mul(a,1/Math.hypot(...a));
const rotate = ([x,y,z]) => {
  let a=.72, b=-.38, c=-.34;
  [y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
  [x,z]=[x*Math.cos(b)+z*Math.sin(b),-x*Math.sin(b)+z*Math.cos(b)];
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z];
};
const center = t => [(2+.72*Math.cos(3*t))*Math.cos(2*t),(2+.72*Math.cos(3*t))*Math.sin(2*t),.72*Math.sin(3*t)];
function point(t,p) {
  const tangent=unit(sub(center(t+.001),center(t-.001)));
  const normal=unit(cross(tangent,[0,0,1]));
  const binormal=unit(cross(tangent,normal));
  const n=add(mul(normal,Math.cos(p)),mul(binormal,Math.sin(p)));
  return [rotate(add(center(t),mul(n,.48))),rotate(n)];
}
const project = ([x,y,z]) => [310+90*x,245-90*y];
const clamp = x=>Math.max(0,Math.min(1,x));
const light=unit([-.65,.85,1]), light2=unit([.8,.15,.8]);
function shade(n) {
  const diffuse=clamp(dot(n,light));
  const spec=Math.pow(clamp(dot(n,unit(add(light,[0,0,1])))),20);
  const rim=Math.pow(1-Math.abs(n[2]),2);
  const band=Math.exp(-Math.pow((n[1]+.22)/.12,2))*.8;
  const violet=clamp(dot(n,light2));
  const base=[78+70*diffuse+33*violet,62+69*diffuse+19*violet,151+75*diffuse+20*violet];
  return base.map((v,i)=>Math.round(255*clamp((v+(255-v)*(spec*.85+band*.52)+rim*[35,27,48][i])/255)));
}
const faces=[], N=240, M=40, tau=2*Math.PI;
for(let i=0;i<N;i++) for(let j=0;j<M;j++){
  const t=i*tau/N,p=j*tau/M,dt=tau/N,dp=tau/M;
  const corners=[[t,p],[t+dt,p],[t+dt,p+dp],[t,p+dp]].map(([u,v])=>point(u,v)[0]);
  const [mid,n]=point(t+dt/2,p+dp/2);
  if(n[2]<-.08) continue;
  const color=shade(n).join(',');
  faces.push({z:mid[2],svg:'<polygon points="'+corners.map(v=>project(v).map(q=>q.toFixed(1)).join(',')).join(' ')+'" fill="rgb('+color+')" stroke="rgb('+color+')" stroke-width=".65" stroke-linejoin="round"/>'});
}
faces.sort((a,b)=>a.z-b.z);
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 490"><defs><filter id="blur"><feGaussianBlur stdDeviation="13"/></filter></defs><ellipse cx="312" cy="443" rx="146" ry="13" fill="#5143a3" opacity=".22" filter="url(#blur)"/>'+faces.map(f=>f.svg).join('')+'</svg>';
writeFileSync(new URL('../public/sculpture.svg',import.meta.url),svg);
