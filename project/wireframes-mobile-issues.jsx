// wireframes-mobile-issues.jsx — Interactive mobile/iPad mockups + analysis card

// ----- Phone shell with notch -----
const PhoneShell = ({ width = 280, height = 600, children }) => (
  <div style={{ width, height, background:'#1a1a1a', border:'2px solid var(--ink)', borderRadius:34, padding:8, position:'relative' }}>
    <div style={{ background:'#fdfcf9', borderRadius:28, height:'100%', overflow:'hidden', display:'flex', flexDirection:'column', position:'relative' }}>
      <div style={{ position:'absolute', top:8, left:'50%', transform:'translateX(-50%)', width:80, height:18, background:'#1a1a1a', borderRadius:12, zIndex:5 }}/>
      {children}
    </div>
  </div>
);

const PhoneTopbar = ({ title, leftIcons, right }) => (
  <div className="row pad-8 gap-4 center" style={{ background:'var(--paper)', borderBottom:'1.5px solid var(--ink)', paddingTop:30 }}>
    {leftIcons}
    <div className="grow"/>
    <span style={{ fontFamily:'Caveat', fontSize:14 }}>{title}</span>
    <div className="grow"/>
    {right}
  </div>
);

// ----- Bottom dock — 5 buttons, controls active screen -----
const Dock = ({ screen, setScreen }) => {
  const items = [
    { id:'draw',    ic:'🎨', label:'Draw' },
    { id:'script',  ic:'📜', label:'Script' },
    { id:'refs',    ic:'👥', label:'Cast' },
    { id:'project', ic:'☁︎', label:'Project' },
    { id:'menu',    ic:'☰',  label:'Menu' },
  ];
  return (
    <div className="row between center" style={{ background:'var(--paper)', borderTop:'1.5px solid var(--ink)', padding:'5px 6px' }}>
      {items.map(it => (
        <div
          key={it.id}
          onClick={() => setScreen(it.id)}
          className="col center"
          style={{
            flex:1, padding:'4px 0', borderRadius:7, cursor:'pointer',
            background: screen===it.id ? 'var(--ink)' : 'transparent',
            color:     screen===it.id ? 'var(--paper)' : 'var(--ink)',
          }}
        >
          <span style={{ fontSize:15 }}>{it.ic}</span>
          <span style={{ fontFamily:'Kalam', fontSize:9, marginTop:1 }}>{it.label}</span>
        </div>
      ))}
    </div>
  );
};

// ----- DRAWING screen -----
const ScrDraw = ({ small }) => {
  const [tool, setTool] = React.useState('brush');
  const [color, setColor] = React.useState('#1a1a1a');
  return (
    <>
      <PhoneTopbar
        title="Mira ep02"
        leftIcons={<><Btn tiny>↶</Btn><Btn tiny>↷</Btn></>}
        right={<><SaveIndicator state="saved"/><Btn tiny title="Animate">▶</Btn></>}
      />
      {/* canvas + filmstrip + brush HUD */}
      <div className="grow relative" style={{ background:'var(--paper-2)', padding:8, minHeight:0 }}>
        <CanvasMock label="Panel 3"/>
        {/* filmstrip pinned top */}
        <div style={{ position:'absolute', top:14, left:'50%', transform:'translateX(-50%)', display:'flex', gap:3 }}>
          {[1,2,3,4,5].map(i => <div key={i} className={`panel-thumb ${i===3?'active':''}`} style={{ width: small ? 24 : 30, background:'#fdfcf9' }}/>)}
          <span className="skbtn tiny" style={{ fontSize:9 }}>+</span>
        </div>
        {/* edge-peek tabs */}
        <div style={{ position:'absolute', left:0, top:'40%', background:'var(--paper)', border:'1.5px solid var(--ink)', borderLeft:0, borderRadius:'0 8px 8px 0', padding:'4px 5px', fontSize:11, fontFamily:'Kalam', cursor:'pointer' }} title="Pull for refs">▶ refs</div>
        <div style={{ position:'absolute', right:0, top:'40%', background:'var(--paper)', border:'1.5px solid var(--ink)', borderRight:0, borderRadius:'8px 0 0 8px', padding:'4px 5px', fontSize:11, fontFamily:'Kalam', cursor:'pointer' }} title="Pull for layers">layers ◀</div>
        {/* floating brush HUD */}
        <div style={{ position:'absolute', left:8, bottom:8, background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:12, padding:'5px 7px', display:'flex', flexDirection:'column', gap:4 }}>
          <div className="row gap-3">
            {['#1a1a1a','#ff7a45','#e55353','#7ed321'].map(c => (
              <span key={c} onClick={() => setColor(c)} style={{ cursor:'pointer', outline: color===c ? '2px solid var(--accent)' : 'none', borderRadius:'50%' }}><Sw c={c}/></span>
            ))}
          </div>
          <div style={{ width:80 }}><Slider pct={20}/></div>
        </div>
      </div>
      {/* secondary tool strip — primary tools */}
      <div className="row between center" style={{ borderTop:'1.5px solid var(--ink)', background:'var(--paper-2)', padding:'4px 8px' }}>
        {[
          { id:'brush', ic:'🖌' }, { id:'pencil', ic:'✎' }, { id:'eraser', ic:'⌫' },
          { id:'fill',  ic:'◐' }, { id:'picker', ic:'◉' }, { id:'lasso',  ic:'◌' }, { id:'text', ic:'T' },
        ].map(t => (
          <span key={t.id} onClick={() => setTool(t.id)} style={{ width:26, height:26, display:'flex', alignItems:'center', justifyContent:'center', borderRadius:5, background: tool===t.id ? 'var(--ink)' : 'transparent', color: tool===t.id ? 'var(--paper)' : 'var(--ink)', fontSize:13, cursor:'pointer' }}>{t.ic}</span>
        ))}
      </div>
    </>
  );
};

// ----- SCRIPT screen — each beat links back to its panel thumb -----
const ScrScript = () => {
  const Beat = ({ n, panel, current, head, body, headWord }) => (
    <div
      className={current ? 'sk pad-8' : 'sk-dash pad-8'}
      style={current
        ? { background:'#fff48a', borderColor:'var(--accent)', borderWidth:2, borderRadius:6 }
        : { borderRadius:6 }
      }
    >
      <div className="row gap-4 center" style={{ marginBottom:4 }}>
        <span className={`tag ${current ? 'acc' : ''}`} style={current ? { background:'var(--accent)', color:'#fff', borderColor:'var(--ink)' } : null}>Beat {n}</span>
        <div className="row gap-3 center" title={`Jump to panel ${panel}`} style={{ cursor:'pointer' }}>
          <div className="panel-thumb" style={{ width:30, height:22, border: current ? '2px solid var(--accent)' : '1.2px solid var(--ink)' }}/>
          <span className="text-mute small" style={{ fontFamily:'Kalam' }}>p{panel}</span>
        </div>
        {current && <><div className="grow"/><span className="smaller" style={{ color:'var(--accent)', fontFamily:'Kalam' }}>◀ now</span></>}
      </div>
      <div style={{ fontSize:11.5 }}>{headWord && <b>{headWord}</b>} {body}</div>
    </div>
  );
  return (
    <>
      <PhoneTopbar
        title="Script"
        leftIcons={<Btn tiny>‹</Btn>}
        right={<Btn tiny>A±</Btn>}
      />
      <div className="col gap-6 pad-10" style={{ overflow:'auto', fontFamily:'Kalam', fontSize:11.5, lineHeight:1.45, flex:1 }}>
        <Beat n={1} panel={1} headWord="EXT ROOFTOP." body="Rain. Mira lands."/>
        <Beat n={2} panel={2} body="She crosses to the vent."/>
        <Beat n={3} panel={3} current headWord="INT VAULT." body={<>Mira at the door. <span className="hl">"we're not alone."</span></>}/>
        <Beat n={4} panel={4} body="Reverse. The figure."/>
        <Beat n={5} panel={5} body="She freezes. Hand to her side."/>
      </div>
      <div className="row pad-8 gap-4" style={{ borderTop:'1.5px solid var(--ink)' }}>
        <Btn tiny>↑ Beat 2</Btn><div className="grow"/><Btn tiny kind="accent">Beat 4 ↓</Btn>
      </div>
    </>
  );
};

// ----- REFS LIST screen -----
const ScrRefs = ({ openChar }) => (
  <>
    <PhoneTopbar
      title="Cast & Refs"
      leftIcons={<Btn tiny>‹</Btn>}
      right={<Btn tiny kind="accent">+</Btn>}
    />
    <div className="row gap-3 pad-8" style={{ borderBottom:'1.2px solid var(--ink-soft)', overflowX:'auto' }}>
      <span className="tag fill smaller">Cast 4</span>
      <span className="tag smaller">Loc 3</span>
      <span className="tag smaller">Props 7</span>
      <span className="tag smaller">Mood 5</span>
    </div>
    <div className="sk-dash row center gap-4" style={{ margin:'8px 10px', padding:'4px 8px', background:'var(--paper-2)' }}>
      <span style={{ fontSize:11 }}>🔍</span>
      <span className="text-mute small" style={{ fontFamily:'Kalam' }}>search…</span>
    </div>
    <div className="col gap-8 pad-10" style={{ overflow:'auto', flex:1 }}>
      {[
        { name:'Mira',        n:5, bg:'#f5e9e0' },
        { name:'Det. Park',   n:3, bg:'#e0d8d0' },
        { name:'Reza',        n:2, bg:'#e6dcd0' },
        { name:'The Voice',   n:1, bg:'#e8e0e8' },
      ].map(c => (
        <div
          key={c.name}
          className="sk pad-8 col gap-4"
          onClick={() => openChar(c.name)}
          style={{ cursor:'pointer' }}
        >
          <div className="row between center">
            <span className="h-hand" style={{ fontSize:13 }}>👤 {c.name}</span>
            <div className="row gap-3 center">
              <span className="tag smaller">{c.n} poses</span>
              <span style={{ fontSize:11, color:'var(--ink-mute)' }}>›</span>
            </div>
          </div>
          <div className="grid gap-3" style={{ gridTemplateColumns:'1fr 1fr 1fr' }}>
            {Array.from({ length: Math.min(3, c.n) }).map((_, i) => <div key={i} className="ref-tile cs" style={{ aspectRatio:'3/4', background:c.bg }}/>)}
          </div>
        </div>
      ))}
    </div>
  </>
);

// ----- CHARACTER EDITOR screen -----
const ScrCharEdit = ({ name, back }) => {
  const [zoom, setZoom] = React.useState(50);
  return (
    <>
      <PhoneTopbar
        title={name || 'Mira'}
        leftIcons={<Btn tiny onClick={back}>‹</Btn>}
        right={<Btn tiny>↗ Canvas</Btn>}
      />
      <div className="col gap-8 pad-10" style={{ overflow:'auto', flex:1 }}>
        {/* Hero pose with zoom slider — tile *itself* grows/shrinks like desktop refs */}
        <div className="sk col gap-4" style={{ padding:8 }}>
          <div style={{ display:'flex', justifyContent:'center' }}>
            <div className="ref-tile cs" style={{ width: 80 + zoom*1.4, aspectRatio:'4/5', background:'#f5e9e0', transition:'width .1s' }}/>
          </div>
          <div className="row gap-6 center" style={{ marginTop:6 }}>
            <span className="label-cap" style={{ fontSize:9 }}>size</span>
            <span style={{ fontSize:11 }}>−</span>
            <input type="range" min="0" max="100" value={zoom} onChange={e => setZoom(+e.target.value)} style={{ flex:1 }}/>
            <span style={{ fontSize:11 }}>+</span>
            <span className="small text-mute" style={{ width:30, textAlign:'right' }}>{50+zoom}%</span>
          </div>
        </div>
        {/* Pose grid */}
        <div className="col gap-4">
          <div className="row between center"><span className="label-cap">poses · 5</span><Btn tiny>+ pose</Btn></div>
          <div className="grid gap-3" style={{ gridTemplateColumns:'1fr 1fr 1fr 1fr' }}>
            {[1,2,3,4,5].map(i => <div key={i} className="ref-tile cs" style={{ aspectRatio:'3/4', background:'#f5e9e0' }}/>)}
            <div className="ref-tile cs sk-dash" style={{ aspectRatio:'3/4', background:'transparent', display:'flex', alignItems:'center', justifyContent:'center' }}><span style={{ fontSize:14, color:'var(--ink-mute)' }}>+</span></div>
          </div>
        </div>
        {/* Profile accordion */}
        <details className="sk pad-8" open>
          <summary className="row between center" style={{ cursor:'pointer', listStyle:'none' }}>
            <span className="label-cap">profile</span>
            <span style={{ fontSize:11, color:'var(--ink-mute)' }}>▾</span>
          </summary>
          <div className="col gap-6" style={{ marginTop:8 }}>
            <div className="col gap-2"><span className="label-cap">role</span>
              <div className="sk-dash" style={{ padding:'3px 6px', borderStyle:'dashed', fontFamily:'Kalam', fontSize:11 }}>Thief, ex-engineer</div>
            </div>
            <div className="col gap-2"><span className="label-cap">voice</span>
              <div className="sk-dash" style={{ padding:'3px 6px', borderStyle:'dashed', fontFamily:'Kalam', fontSize:11 }}>Dry, low-key. Half-sentences.</div>
            </div>
            <div className="col gap-2"><span className="label-cap">wants</span>
              <div className="sk-dash" style={{ padding:'3px 6px', borderStyle:'dashed', fontFamily:'Kalam', fontSize:11 }}>Find her brother. Get out clean.</div>
            </div>
          </div>
        </details>
        {/* Palette */}
        <div className="sk pad-8 col gap-4">
          <span className="label-cap">palette</span>
          <div className="row gap-4 center">
            <Sw c="#3a2a1a"/><Sw c="#c97244"/><Sw c="#e8d8c4"/><Sw c="#7a4a2a"/>
            <span className="skbtn tiny">+</span>
            <div className="grow"/>
            <span className="skbtn tiny">→ brush</span>
          </div>
        </div>
      </div>
    </>
  );
};

// ----- PROJECT (save / export) screen -----
const ScrProject = () => (
  <>
    <PhoneTopbar
      title="Project"
      leftIcons={<Btn tiny>‹</Btn>}
      right={<Btn tiny>⚙</Btn>}
    />
    <div className="col gap-10 pad-10" style={{ overflow:'auto', flex:1 }}>
      <div className="sk pad-10 col gap-6">
        <div className="row between center">
          <span className="h-hand" style={{ fontSize:14 }}>The Heist · ep 02</span>
          <SaveIndicator state="saved"/>
        </div>
        <div className="text-mute small">8 panels · 5 beats · 4 characters · 23 refs</div>
      </div>
      <div className="col gap-6">
        <span className="label-cap">save</span>
        <Btn>☁︎ Sync to cloud</Btn>
        <Btn>💾 Save snapshot now</Btn>
        <Btn>↩ Restore previous version…</Btn>
      </div>
      <div className="col gap-6">
        <span className="label-cap">export</span>
        <Btn>🖼 PNG · single panel</Btn>
        <Btn>🎬 PNG sequence (animation)</Btn>
        <Btn>📄 PDF · all panels</Btn>
        <Btn>📦 .kpz project (incl. refs + script)</Btn>
      </div>
      <div className="col gap-6">
        <span className="label-cap">history</span>
        {['Just now','12 min ago','Today, 9:14 am','Yesterday','3 days ago'].map((t, i) => (
          <div key={t} className="sk pad-8 row between center">
            <span className="small">{t}</span>
            <span className="small text-mute">{i===0 ? 'auto' : 'snapshot'}</span>
            <Btn tiny>restore</Btn>
          </div>
        ))}
      </div>
    </div>
  </>
);

// ----- EMPTY / Onboarding state -----
const ScrEmpty = () => (
  <>
    <PhoneTopbar
      title="KPZ Draw"
      leftIcons={<Btn tiny>☰</Btn>}
      right={<Btn tiny>?</Btn>}
    />
    <div className="col gap-12 pad-16 grow center" style={{ textAlign:'center', flex:1, justifyContent:'center' }}>
      <div className="h-ink" style={{ fontSize:34, lineHeight:1 }}>Start a story</div>
      <div className="text-soft" style={{ fontFamily:'Kalam', fontSize:12, maxWidth:200 }}>Pick a starting point. Don't worry — you can change everything later.</div>
      <div className="col gap-8" style={{ width:200 }}>
        <Btn kind="accent">＋ Blank panel</Btn>
        <Btn>📜 Start from a script</Btn>
        <Btn>👥 Start with characters</Btn>
        <Btn>📂 Open project…</Btn>
      </div>
      <div className="text-mute small" style={{ marginTop:12, fontFamily:'Kalam' }}>recent</div>
      <div className="row gap-6 center" style={{ flexWrap:'wrap', justifyContent:'center' }}>
        <span className="tag">The Heist</span>
        <span className="tag">Garden</span>
        <span className="tag">Untitled 3</span>
      </div>
    </div>
  </>
);

// ----- INTERACTIVE PHONE (self-contained, dock-driven) -----
const InteractivePhone = ({ width = 280, height = 600, initial = 'draw' }) => {
  const [screen, setScreen] = React.useState(initial);
  const [charName, setCharName] = React.useState('Mira');
  const small = width < 320;

  const goChar = (name) => { setCharName(name); setScreen('char'); };
  const back  = () => setScreen('refs');

  // synthetic "menu" doesn't have its own screen — show empty as placeholder
  let body;
  switch (screen) {
    case 'script':  body = <ScrScript/>; break;
    case 'refs':    body = <ScrRefs openChar={goChar}/>; break;
    case 'char':    body = <ScrCharEdit name={charName} back={back}/>; break;
    case 'project': body = <ScrProject/>; break;
    case 'menu':    body = <ScrEmpty/>; break;
    case 'draw':
    default:        body = <ScrDraw small={small}/>;
  }

  return (
    <PhoneShell width={width} height={height}>
      {body}
      <Dock screen={screen === 'char' ? 'refs' : screen} setScreen={setScreen}/>
    </PhoneShell>
  );
};

// ----- iPad shell (same component, larger viewport) -----
const IPadFrame = () => (
  <div style={{ width: 820, height: 600, background:'#1a1a1a', border:'2px solid var(--ink)', borderRadius:30, padding:14, position:'relative' }}>
    <div style={{ background:'#fdfcf9', borderRadius:18, height:'100%', overflow:'hidden', display:'flex', flexDirection:'column', position:'relative' }}>
      {/* iPad has no notch — front camera dot */}
      <div style={{ position:'absolute', top:'50%', left:6, transform:'translateY(-50%)', width:6, height:6, borderRadius:'50%', background:'#1a1a1a', zIndex:5 }}/>
      {/* Use the same draw screen layout, scaled up */}
      <IPadDraw/>
    </div>
  </div>
);

// iPad Drawing — same primitives, more breathing room
const IPadDraw = () => {
  const [screen, setScreen] = React.useState('draw');
  const [tool, setTool] = React.useState('brush');
  const [color, setColor] = React.useState('#ff7a45');

  if (screen !== 'draw') {
    // for non-draw screens show the same components but full-bleed
    return (
      <>
        <div className="grow" style={{ overflow:'hidden', display:'flex', flexDirection:'column', minHeight:0 }}>
          {screen === 'script'  && <ScrScript/>}
          {screen === 'refs'    && <ScrRefs openChar={() => {}}/>}
          {screen === 'project' && <ScrProject/>}
          {screen === 'menu'    && <ScrEmpty/>}
        </div>
        <Dock screen={screen} setScreen={setScreen}/>
      </>
    );
  }

  return (
    <>
      <div className="row pad-8 gap-6 center" style={{ background:'var(--paper)', borderBottom:'1.5px solid var(--ink)' }}>
        <Btn tiny>☰</Btn>
        <Btn tiny>↶</Btn><Btn tiny>↷</Btn>
        <span style={{ fontFamily:'Caveat', fontSize:16, marginLeft:6 }}>Mira & the Vault</span>
        <SaveIndicator state="saved"/>
        <div className="grow"/>
        <div className="row gap-3" style={{ background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:8, padding:2 }}>
          <span className="skbtn tiny" style={{ background:'var(--ink)', color:'var(--paper)', border:'none' }}>📖 Both</span>
          <span className="skbtn tiny" style={{ border:'none', background:'transparent' }}>🎬 Canvas</span>
          <span className="skbtn tiny" style={{ border:'none', background:'transparent' }}>📜 Script</span>
        </div>
        <div className="grow"/>
        <Btn tiny kind="accent">☰ Menu</Btn>
      </div>
      <div className="row grow" style={{ minHeight:0 }}>
        {/* canvas + edge peeks */}
        <div className="col grow" style={{ padding:10, gap:8, position:'relative', minWidth:0 }}>
          {/* canvas toolbar */}
          <div className="row between center gap-8" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:7, padding:'4px 10px' }}>
            <div className="row gap-6 center">
              <span className="skbtn tiny"><span style={{ display:'inline-block', width:11, height:11, borderRadius:'50%', background:color, border:'1px solid var(--ink)', marginRight:4, verticalAlign:'middle' }}/>8px ⚙</span>
            </div>
            <div className="row gap-3 center">
              {['#1a1a1a','#ff7a45','#e55353','#f5a623','#7ed321','#4a90e2'].map(c => (
                <span key={c} onClick={() => setColor(c)} style={{ cursor:'pointer', outline: color===c ? '2px solid var(--accent)' : 'none', borderRadius:'50%' }}><Sw c={c}/></span>
              ))}
            </div>
          </div>
          <div style={{ position:'relative', flex:1, minHeight:0 }}>
            <CanvasMock label="Frame 3 — Mira at the door"/>
            {/* edge tabs */}
            <div style={{ position:'absolute', left:0, top:'40%', background:'var(--paper)', border:'1.5px solid var(--ink)', borderLeft:0, borderRadius:'0 8px 8px 0', padding:'5px 6px', fontSize:11, fontFamily:'Kalam', cursor:'pointer' }}>▶ refs</div>
            <div style={{ position:'absolute', right:0, top:'40%', background:'var(--paper)', border:'1.5px solid var(--ink)', borderRight:0, borderRadius:'8px 0 0 8px', padding:'5px 6px', fontSize:11, fontFamily:'Kalam', cursor:'pointer' }}>layers ◀</div>
          </div>
          {/* mini frame timeline */}
          <div className="row gap-3 center" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:6, padding:'4px 8px' }}>
            <Btn tiny>◀</Btn><Btn tiny>▶</Btn>
            <div style={{ width:1, height:14, background:'var(--ink-mute)' }}/>
            <span className="small">onion</span>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="panel-thumb" style={{ width:38, opacity: i===2 ? 1 : 0.55, border: i===2 ? '2px solid var(--accent)' : '1px solid var(--ink)' }}/>
            ))}
          </div>
        </div>
        {/* primary tools rail (right edge of canvas, vertical) */}
        <div className="col" style={{ width:46, borderLeft:'1.5px solid var(--ink)', background:'var(--paper)', padding:'8px 6px', gap:5 }}>
          {[
            { id:'brush', ic:'🖌' },{ id:'pencil', ic:'✎' },{ id:'eraser', ic:'⌫' },
            { id:'fill', ic:'◐' },{ id:'picker', ic:'◉' },{ id:'lasso', ic:'◌' },
            { id:'text', ic:'T' },{ id:'shape', ic:'▢' },{ id:'hand', ic:'✋' },
          ].map(t => (
            <div
              key={t.id}
              onClick={() => setTool(t.id)}
              style={{
                width:34, height:34, display:'flex', alignItems:'center', justifyContent:'center',
                borderRadius:6, cursor:'pointer',
                background: tool===t.id ? 'var(--ink)' : 'transparent',
                color:     tool===t.id ? 'var(--paper)' : 'var(--ink)',
                fontSize:15,
              }}
            >{t.ic}</div>
          ))}
        </div>
      </div>
      <Dock screen={screen} setScreen={setScreen}/>
    </>
  );
};

// ----- MOBILE SET — three phones, each interactive -----
const MobileSet = () => (
  <div className="col gap-16" style={{ padding:'14px 20px' }}>
    <div className="row between center" style={{ flexWrap:'wrap', gap:10 }}>
      <div className="h-ink" style={{ fontSize:24 }}>Mobile · 6 screens, all interactive</div>
      <span className="text-soft small" style={{ fontFamily:'Kalam' }}>Tap the bottom dock on any phone to switch screens. Tap a character on Cast to open its editor.</span>
    </div>
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3, max-content)', gap:'24px 28px', justifyContent:'center', alignItems:'flex-start' }}>
      {[
        { initial:'draw',    label:'Drawing',          sub:'5-button thumb dock + edge peeks' },
        { initial:'script',  label:'Script',           sub:'Beats jump to panels' },
        { initial:'refs',    label:'Cast & References', sub:'Tap a row → editor opens' },
        { initial:'char',    label:'Character editor', sub:'Per-card zoom slider' },
        { initial:'project', label:'Project · save & export', sub:'Cloud sync + .kpz download' },
        { initial:'menu',    label:'Empty / Start',    sub:'New users land here' },
      ].map(s => (
        <div key={s.initial} className="col gap-6 center">
          <InteractivePhone initial={s.initial}/>
          <span className="h-ink" style={{ fontSize:16 }}>{s.label}</span>
          <span className="text-mute small" style={{ fontFamily:'Kalam' }}>{s.sub}</span>
        </div>
      ))}
    </div>
  </div>
);

// ---------- ANALYSIS CARD ----------
const Issues = () => (
  <div className="sk pad-16 col gap-12" style={{ width:940 }}>
    <div className="row between center">
      <div className="h-ink" style={{ fontSize:32, fontWeight:700 }}>What's broken today, & what V3a fixes</div>
      <span className="tag">v3.8.2 read</span>
    </div>
    <div className="hr-sketch"/>
    <div className="grid gap-12" style={{ gridTemplateColumns:'1fr 1fr' }}>
      {[
        ['Color picker is in Layers tab, brush sliders in Brush tab — split for one mental action.','Unified always-visible color row + brush popover with live preview.'],
        ['References are a flat list — no character grouping, no tags, no pose set.','Cast & References tabs (Cast/Loc/Props/Mood) + per-card zoom slider.'],
        ['Script is a tab inside the right panel — easy to miss, can\'t read while drawing.','Topbar mode toggle: Script + Canvas / Canvas / Script. Beat ↔ panel link.'],
        ['Mobile chrome is parallel duplicate of desktop — twice the surface to maintain.','Bottom dock = 5 buttons, screens swap. Same components, two layouts.'],
        ['Tool rail vs. mobile tool popover hold the same state in two places.','Single source of truth: one Tool component, two layouts.'],
        ['"+ / − Panel" buttons sit far from the panel nav.','Filmstrip owns +/−. Animation column owns frame ops.'],
        ['Status bar info invisible on mobile.','Save indicator (cloud) in topbar, project info on Project screen.'],
        ['Auth box + profile menu eat top-bar real estate.','Slim avatar chip with dropdown.'],
        ['No animation feature — but storyboards live and die by motion timing.','Procreate-style Animation column: onion skin, frames, play, FPS, loop.'],
        ['No save status visible — users lose work.','Cloud icon: grey/orange/green. Project screen has snapshot history.'],
      ].map(([bad, good], i) => (
        <div key={i} className="row gap-8" style={{ alignItems:'flex-start' }}>
          <span className="dot">{i+1}</span>
          <div className="col gap-4">
            <div style={{ fontFamily:'Kalam', fontSize:14, color:'var(--ink)' }}><b>Problem.</b> {bad}</div>
            <div style={{ fontFamily:'Kalam', fontSize:13, color:'var(--ink-soft)' }}><b>Fix.</b> {good}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="hr-sketch"/>
    <div className="row gap-12">
      <div className="notes-block" style={{ flex:1 }}>
        <h4>The shape of V3a</h4>
        <ul>
          <li>Topbar — save indicator, mode toggle (Script+Canvas/Canvas/Script), profile chip.</li>
          <li>Left — Cast & References as a self-contained editor; per-card zoom slider; tabs for Cast/Loc/Props/Mood.</li>
          <li>Vertical tool rail with extras built in (panel frame, speech bubble, screen tone, symmetry, perspective, ruler, guides, snap).</li>
          <li>Center — canvas with onion-skin overlay + frame timeline.</li>
          <li>Right — animation column (onion skin, play, FPS), then layers, then live script.</li>
        </ul>
      </div>
      <div className="notes-block" style={{ flex:1, background:'#e3ead8' }}>
        <h4>What carries over</h4>
        <ul>
          <li>Same KPZ orange accent, same dark text — no reskin.</li>
          <li>Same icon set — moved, not redrawn.</li>
          <li>Mobile and iPad share layout — bottom dock, edge-peek drawers.</li>
          <li>Click anything in this prototype — it responds.</li>
        </ul>
      </div>
    </div>
  </div>
);

Object.assign(window, { Issues, MobileSet, InteractivePhone, IPadFrame });
