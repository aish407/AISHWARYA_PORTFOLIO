import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function Icon({ name, size=20 }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    diagonal: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/></>,
    menu: <><path d="M4 8h16M4 16h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
    spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1-.3-1.8-1-2.3 3.4-.4 6.9-1.7 6.9-7.3a5.7 5.7 0 0 0-1.5-4 5.3 5.3 0 0 0-.2-4S18 1.5 15 3.5a14 14 0 0 0-7 0C5 1.5 3.8 1.9 3.8 1.9a5.3 5.3 0 0 0-.2 4 5.7 5.7 0 0 0-1.5 4c0 5.6 3.5 6.9 6.9 7.3-.6.5-1 1.3-1 2.3V22"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1m4 9.9v-7m0 3c0-4 5-4 5 0v4"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.1"/></>,
    pause: <><path d="M9 5v14M15 5v14"/></>,
    play: <><path d="m8 5 11 7-11 7z"/></>,
    left: <><path d="m15 6-6 6 6 6"/></>,
    right: <><path d="m9 6 6 6-6 6"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Header({name}) {
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState('home');
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting) setActive(e.target.id); });
    },{rootMargin:'-25% 0px -55% 0px'});
    document.querySelectorAll('section[id]').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return <header className="header">
    <div className="header-inner shell">
      <a className="brand" href="#home" onClick={()=>setOpen(false)} aria-label={name+' home'}>
        <span className="brand-mark">{name.charAt(0).toUpperCase()}<span>.</span></span><span className="brand-name">{name}<small>Portfolio</small></span>
      </a>
      <button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}><Icon name={open?'close':'menu'}/></button>
      <nav className={open?'nav open':'nav'} aria-label="Main navigation">
        {['Work','About'].map(label=><a key={label} className={active===label.toLowerCase()?'active':''} href={'#'+label.toLowerCase()} onClick={()=>setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <Icon name="diagonal" size={16}/></a>
      </nav>
    </div>
  </header>;
}

function Hero({profile}) {
  return <section id="home" className="hero shell">
    <div className="hero-copy">
      <div className="availability"><span className="status-dot"/>{profile.availability}</div>
      <h1>{profile.headline.map((line,i)=><span key={i} className={i>=Math.max(1,profile.headline.length-2)?'accent-text':''}>{line}</span>)}</h1>
      <p className="intro">{profile.intro}</p>
      <div className="hero-actions">
        <a className="button primary" href="#work">Explore my work <Icon name="arrow" size={19}/></a>
        <a className="text-link" href="#about">About me <Icon name="diagonal" size={16}/></a>
      </div>
      <SocialLinks socials={profile.socials}/>
    </div>
    <div className="hero-art" aria-label="Original violet sculptural artwork" role="img">
      <div className="art-grid"/>
      <span className="art-corner top">+</span><span className="art-corner bottom">+</span>
      <span className="art-index">FIG. 01 <i/> DIGITAL FORM</span>
      <img className="sculpture" src="/sculpture.svg" alt="" fetchPriority="high"/>
      <div className="art-tag"><span className="art-icon"><Icon name="code" size={19}/></span><span>AI × Engineering</span></div>
    </div>
  </section>;
}

function SocialLinks({socials,labels=false}) {
  if(!socials) return null;
  const links=[
    ['github','GitHub',socials.github],['linkedin','LinkedIn',socials.linkedin],
    ['instagram','Instagram',socials.instagram],['mail','Email',socials.email && 'mailto:'+socials.email]
  ];
  return <div className={'social-links'+(labels?' with-labels':'')} aria-label="Social links">
    {links.filter(([, ,url])=>url).map(([icon,label,url])=><a key={label} href={url} aria-label={label} title={label}
      {...(icon==='mail'?{}:{target:'_blank',rel:'noopener noreferrer'})}><Icon name={icon} size={19}/>{labels && <span>{label}</span>}</a>)}
  </div>;
}

function IntelligenceArt({art}) {
  const map=['urban','mobility'].includes(art);
  return <div className={'project-art intelligence-art art-'+art} aria-hidden="true">
    <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={'grid-'+art} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".13"/></pattern>
      </defs>
      <rect width="360" height="200" fill={'url(#grid-'+art+')'}/>
      {art==='crowd' && <g>
        <rect x="41" y="34" width="278" height="135" rx="12" className="diagram-surface"/>
        <path d="M55 139h250M55 58h250" className="diagram-line"/>
        {[0,1,2,3,4].map((n)=><g key={n} transform={'translate('+(72+n*45)+' '+(62+(n%2)*9)+')'}>
          <rect width="34" height="72" rx="4" fill="none" stroke="currentColor" strokeDasharray="4 3"/>
          <circle cx="17" cy="22" r="8" fill="currentColor" opacity=".75"/>
          <path d="M6 54v-8q0-13 11-13t11 13v8z" fill="currentColor" opacity=".55"/>
        </g>)}
      </g>}
      {map && <g>
        {Array.from({length:5},(_,x)=>Array.from({length:3},(_,y)=><rect key={x+'-'+y} x={32+x*62} y={26+y*52} width="48" height="37" rx="5" fill="currentColor" opacity={.10+(x+y)%3*.04}/>))}
        <path d="M15 151 89 151 89 89 211 89 211 37 327 37" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        {[[89,151],[211,89],[286,37]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="10" fill="currentColor" opacity=".18"/><circle cx={x} cy={y} r="5" fill="currentColor"/></g>)}
      </g>}
      {art==='cache' && <g>
        {[0,1,2].map(n=><g key={n} transform={'translate(0 '+(n*29)+')'}>
          <rect x="102" y="30" width="156" height="24" rx="7" className="diagram-surface"/>
          <circle cx="117" cy="42" r="4" fill="currentColor"/><path d="M132 42h72m12 0h24" className="diagram-line"/>
        </g>)}
      </g>}
      {art==='data' && <g>
        <rect x="43" y="28" width="274" height="142" rx="12" className="diagram-surface"/>
        {[60,85,110,135].map(y=><path key={y} d={'M61 '+y+'h238'} className="diagram-line" opacity=".4"/>)}
        <path d="M61 139 93 117 121 126 154 80 182 93 217 62 248 77 298 44" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        {[ [154,80],[217,62],[298,44] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
      </g>}
      {art==='sync' && <g>
        <rect x="38" y="52" width="100" height="96" rx="12" className="diagram-surface"/>
        <rect x="222" y="52" width="100" height="96" rx="12" className="diagram-surface"/>
        {[60,80,100].map(y=><g key={y}><path d={'M55 '+y+'h65'} className="diagram-line"/><path d={'M239 '+y+'h65'} className="diagram-line"/></g>)}
        <path d="M151 85h57l-9-9m9 9-9 9m10 23h-57l9-9m-9 9 9 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
      {art==='wellbeing' && <g>
        {[50,70,90].map(r=><circle key={r} cx="180" cy="100" r={r} fill="none" stroke="currentColor" strokeOpacity=".25"/>)}
        <path d="M49 106h75l15-28 21 52 21-72 22 48h108" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      </g>}
      {art==='recycle' && <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="122" y="50" width="116" height="100" rx="17" className="diagram-surface"/>
        <circle cx="180" cy="100" r="29"/><circle cx="180" cy="100" r="15"/>
        <path d="M146 36q34-20 69 0l-11-2m11 2-4-11M214 164q-34 20-69 0l11 2m-11-2 4 11"/>
      </g>}
    </svg>
  </div>;
}

function MiniChart() {
  return <svg className="mini-chart" viewBox="0 0 220 65" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7464ff" stopOpacity=".35"/><stop offset="1" stopColor="#7464ff" stopOpacity="0"/></linearGradient></defs>
    <path d="M0 53 L20 46 34 49 51 31 69 38 85 27 102 32 121 14 138 22 157 13 176 18 194 5 220 9 V65 H0Z" fill="url(#chartFill)"/>
    <path d="M0 53 L20 46 34 49 51 31 69 38 85 27 102 32 121 14 138 22 157 13 176 18 194 5 220 9" fill="none" stroke="#7464ff" strokeWidth="3"/>
  </svg>;
}
function ProjectArt({art}) {
  if(['crowd','urban','cache','mobility','data','sync','wellbeing','recycle'].includes(art)) return <IntelligenceArt art={art}/>;
  if(art==='forma') return <div className="project-art forma" aria-hidden="true">
    <div className="forma-window"><div className="mock-top"><b>forma.</b><span>COLLECTION &nbsp; / &nbsp; SHOP</span></div>
      <div className="forma-body"><div><small>OBJECTS / 01</small><strong>Form<br/> &amp; function.</strong><i>Discover collection ↗</i></div><div className="vase-scene"><div className="vase-neck"/><div className="vase"/></div></div>
    </div>
  </div>;
  if(art==='pulse') return <div className="project-art pulse" aria-hidden="true">
    <div className="pulse-window"><div className="mock-top"><b>◈ &nbsp; Pulse</b><span>•••</span></div>
      <div className="board-title">Project board <small>Workspace / Overview</small></div>
      <div className="board">{['To do','In progress','Done'].map((s,i)=><div key={s}><b><i className={'board-dot d'+i}/>{s}</b><span/><span/></div>)}</div>
    </div>
  </div>;
  return <div className="project-art orbit" aria-hidden="true">
    <div className="orbit-window"><div className="mock-top"><b>◉ &nbsp; Orbit</b><span>● &nbsp; ● &nbsp; ●</span></div>
      <div className="orbit-body"><div className="mock-side"><i/><i/><i/><i/></div><div className="chart-area"><small>Overview</small><strong>24.8k <em>+12%</em></strong><MiniChart/></div></div>
    </div>
  </div>;
}

function ProjectDialog({project,onClose}) {
  const ref=useRef(null);
  useEffect(()=>{const el=ref.current; el.showModal(); return ()=>{if(el.open) el.close();};},[]);
  return <dialog ref={ref} className="project-dialog" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget) e.currentTarget.close();}}>
    <button className="close-dialog" aria-label="Close project details" onClick={()=>ref.current.close()}><Icon name="close"/></button>
    <ProjectArt art={project.art}/>
    <div className="dialog-copy"><span className="eyebrow">{project.category}</span><h2>{project.title}</h2><p>{project.details}</p>
      <div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      {project.url && <a className="repo-link" href={project.url} target="_blank" rel="noopener noreferrer"><Icon name="github" size={17}/> View repository <Icon name="diagonal" size={15}/></a>}
    </div>
  </dialog>;
}
function ProjectCarousel({projects,onSelect,paused}) {
  const viewport=useRef(null);
  const track=useRef(null);
  const position=useRef(0);
  const period=useRef(0);
  const interaction=useRef({hover:false,focus:false,down:false,until:0});
  const [copies,setCopies]=useState(4);
  const [playing,setPlaying]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(()=>{
    const el=viewport.current;
    if(!el) return;
    const measure=()=>{
      const group=track.current?.firstElementChild;
      if(!group) return;
      const width=group.getBoundingClientRect().width;
      period.current=width;
      setCopies(Math.max(3,Math.ceil(el.clientWidth/Math.max(width,1))+2));
    };
    position.current=0; el.scrollLeft=0;
    const observer=new ResizeObserver(measure);
    observer.observe(el);
    if(track.current?.firstElementChild) observer.observe(track.current.firstElementChild);
    measure();
    return ()=>observer.disconnect();
  },[projects]);

  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>setPlaying(!media.matches);
    media.addEventListener('change',change);
    return ()=>media.removeEventListener('change',change);
  },[]);

  useEffect(()=>{
    const el=viewport.current;
    if(!el || !playing || paused) return;
    let frame=0, previous=0;
    const tick=now=>{
      const state=interaction.current;
      if(playing && !paused && !state.hover && !state.focus && !state.down && now>state.until && period.current>0) {
        if(previous) {
          const delta=Math.min(now-previous,50)*.032;
          position.current=(position.current+delta)%period.current;
          el.scrollLeft=position.current;
        }
        previous=now;
      } else previous=0;
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[playing,paused]);

  function syncScroll() {
    const left=viewport.current.scrollLeft;
    if(Math.abs(left-position.current)>2) position.current=left;
  }
  function move(direction) {
    const el=viewport.current;
    interaction.current.until=performance.now()+1400;
    const width=track.current.firstElementChild.firstElementChild?.getBoundingClientRect().width || 320;
    if(direction<0 && el.scrollLeft<width && period.current>0) {
      el.scrollLeft+=period.current;
      position.current=el.scrollLeft;
    }
    el.scrollBy({left:direction*(width+18),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  if(!projects.length) return <p className="empty-projects">No projects in this category.</p>;
  return <div className="carousel">
    <div className="carousel-toolbar">
      <span>Explore the collection</span>
      <div className="carousel-controls">
        <button className="motion-toggle" onClick={()=>setPlaying(!playing)} aria-label={playing?'Pause project motion':'Play project motion'}><Icon name={playing?'pause':'play'} size={15}/>{playing?'Pause':'Play'}</button>
        <button onClick={()=>move(-1)} aria-label="Previous projects"><Icon name="left" size={17}/></button>
        <button onClick={()=>move(1)} aria-label="Next projects"><Icon name="right" size={17}/></button>
      </div>
    </div>
    <div ref={viewport} className="carousel-viewport" role="region" aria-label="Scrolling project cards" tabIndex={0}
      onScroll={syncScroll}
      onPointerEnter={e=>{if(e.pointerType==='mouse'||e.pointerType==='pen') interaction.current.hover=true;}}
      onPointerLeave={()=>{interaction.current.hover=false; interaction.current.down=false;}}
      onPointerDown={()=>{interaction.current.down=true; interaction.current.focus=false;}}
      onPointerUp={()=>{interaction.current.down=false; interaction.current.until=performance.now()+1000;}}
      onPointerCancel={()=>{interaction.current.down=false; interaction.current.until=performance.now()+1000;}}
      onFocus={e=>{interaction.current.focus=e.target.matches(':focus-visible');}}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) interaction.current.focus=false;}}
      onWheel={()=>{interaction.current.until=performance.now()+1200;}}>
      <div className="carousel-track" ref={track}>
        {Array.from({length:copies},(_,copy)=><div className="carousel-group" key={copy} aria-hidden={copy>0?true:undefined}>
          {projects.map(p=><article className="project-card" key={p.slug}>
            <button className="card-button" tabIndex={copy>0?-1:0} onClick={()=>onSelect(p)} aria-label={'View '+p.title+' details'}>
              <ProjectArt art={p.art}/>
              <div className="card-content"><div className="card-heading"><h3>{p.title}</h3><span className="card-arrow"><Icon name="diagonal" size={19}/></span></div>
                <p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
              </div>
            </button>
          </article>)}
        </div>)}
      </div>
    </div>
  </div>;
}
function Work({projects}) {
  const [filter,setFilter]=useState('All');
  const [selected,setSelected]=useState(null);
  const categories=['All',...new Set(projects.map(p=>p.category))];
  const visible=useMemo(()=>filter==='All'?projects:projects.filter(p=>p.category===filter),[filter,projects]);
  return <section id="work" className="work-section section shell">
    <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> 01 / SELECTED WORK</div><h2>Selected <span className="gradient-text">projects.</span></h2></div>
      <div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} className={filter===c?'chosen':''} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>
    </div>
    <ProjectCarousel key={filter} projects={visible} onSelect={setSelected} paused={!!selected}/>
    {selected && <ProjectDialog project={selected} onClose={()=>setSelected(null)}/>}
  </section>;
}
function About({profile}) {
  return <section id="about" className="about-section section shell">
    <div className="eyebrow"><span className="eyebrow-line"/> 02 / ABOUT</div>
    <div className="about-layout"><div><h2>Behind the work<span className="accent-dot">.</span></h2><p>{profile.about}</p></div>
      <div className="skills-panel"><div className="panel-title"><Icon name="layers"/> Skills & tools</div><div className="skills">{profile.skills.map(s=><span key={s.name}>{s.name}</span>)}</div></div>
    </div>
  </section>;
}
function Contact({socials}) {
  const [status,setStatus]=useState({type:'',text:''});
  const [sending,setSending]=useState(false);
  async function submit(e) {
    e.preventDefault(); const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    setSending(true); setStatus({type:'',text:''});
    try {
      const res=await fetch('/api/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const body=await res.json();
      if(!res.ok) throw new Error(body.error || 'Unable to send your message.');
      setStatus({type:'success',text:'Your message has been saved. Thank you for getting in touch.'}); form.reset();
    } catch(err) { setStatus({type:'error',text:err.message || 'Please try again.'}); }
    finally { setSending(false); }
  }
  return <section id="contact" className="contact-section section shell">
    <div className="contact-box"><div><div className="eyebrow"><span className="eyebrow-line"/> 03 / CONTACT</div><h2>Let’s create<br/>something together<span className="accent-dot">.</span></h2><p>Have a project or opportunity in mind? Leave a message below or connect directly.</p><SocialLinks socials={socials} labels/>{socials?.email && <a className="email-link" href={'mailto:'+socials.email}>{socials.email}</a>}</div>
      <form onSubmit={submit}>
        <label>Your name<input name="name" placeholder="Alex Smith" required minLength="2" maxLength="100"/></label>
        <label>Email address<input name="email" type="email" placeholder="alex@example.com" required maxLength="254"/></label>
        <label>Message<textarea name="message" placeholder="Tell me about your idea…" required minLength="10" maxLength="5000" rows="4"/></label>
        <button className="button primary" disabled={sending}>{sending?'Sending…':'Send message'} <Icon name="arrow" size={18}/></button>
        {status.text && <p className={'form-status '+status.type} role="status">{status.text}</p>}
      </form>
    </div>
  </section>;
}
function App() {
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    Promise.all(['/api/profile','/api/projects'].map(url=>fetch(url,{signal:controller.signal}).then(r=>{if(!r.ok) throw new Error('API unavailable'); return r.json();})))
      .then(([profile,projects])=>setData({profile,projects}))
      .catch(err=>{if(err.name!=='AbortError') setError('The portfolio API could not be reached.');});
    return ()=>controller.abort();
  },[attempt]);
  if(error) return <main className="load-state"><p>{error}</p><button className="button primary" onClick={()=>{setError('');setAttempt(n=>n+1);}}>Try again</button></main>;
  if(!data) return <main className="load-state" aria-live="polite">Loading portfolio…</main>;
  return <><Header name={data.profile.name}/><main><Hero profile={data.profile}/><Work projects={data.projects}/><About profile={data.profile}/><Contact socials={data.profile.socials}/></main>
    <footer className="footer shell"><span>© {new Date().getFullYear()} {data.profile.name}</span><a href="#home">Back to top ↑</a></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
