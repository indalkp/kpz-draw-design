// wireframes-v3-modals.jsx — Project Gallery + Settings modals

// Shared modal shell (sketchy)
const ModalShell = ({ open, onClose, title, subtitle, w = 760, h = 520, children, footer }) => {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position:'absolute', inset:0, background:'rgba(20,18,15,0.35)',
        display:'flex', alignItems:'center', justifyContent:'center',
        zIndex:90, backdropFilter:'blur(1px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="sk col"
        style={{
          width:w, height:h, background:'var(--paper)',
          borderRadius:'10px 7px 11px 8px / 8px 11px 7px 10px',
          padding:0, overflow:'hidden',
          boxShadow:'4px 5px 0 rgba(0,0,0,0.08)',
        }}
      >
        <div className="row between center pad-8" style={{ borderBottom:'1.5px solid var(--ink)', background:'var(--paper-2)' }}>
          <div className="col" style={{ gap:0 }}>
            <span className="h-ink" style={{ fontSize:18 }}>{title}</span>
            {subtitle && <span className="small text-mute">{subtitle}</span>}
          </div>
          <Btn tiny onClick={onClose} title="Close">✕</Btn>
        </div>
        <div className="grow col" style={{ minHeight:0 }}>{children}</div>
        {footer && (
          <div className="row between center pad-8 gap-8" style={{ borderTop:'1.5px solid var(--ink)', background:'var(--paper-2)' }}>{footer}</div>
        )}
      </div>
    </div>
  );
};

// ---------- T2.5 Project Gallery ----------
const PROJECTS = [
  { id:'mira',   name:'Mira & the Vault',     panels:8,  updated:'just now',     starred:true,  cloud:'synced',  thumb:['#f5d8c0','#1a1a1a'] },
  { id:'reef',   name:'Reef Patrol — pilot',  panels:24, updated:'2 hours ago',  starred:false, cloud:'synced',  thumb:['#bcd9e8','#2b3a4a'] },
  { id:'kite',   name:'Kite Rider',           panels:12, updated:'yesterday',    starred:true,  cloud:'synced',  thumb:['#e8d8f0','#3a2b4a'] },
  { id:'oni',    name:'Oni — short',          panels:6,  updated:'3 days ago',   starred:false, cloud:'pending', thumb:['#1a1a1a','#ff7a45'] },
  { id:'cafe',   name:'Café anthology',       panels:32, updated:'last week',    starred:false, cloud:'synced',  thumb:['#fbe8d4','#8a857d'] },
  { id:'ghost',  name:'Ghost Field (draft)',  panels:4,  updated:'2 weeks ago',  starred:false, cloud:'local',   thumb:['#e8e6e0','#1a1a1a'] },
  { id:'spark',  name:'Spark — concept',      panels:18, updated:'last month',   starred:false, cloud:'synced',  thumb:['#fff3a0','#3a2b1a'] },
  { id:'titan',  name:'Titan Crew',           panels:48, updated:'2 months ago', starred:false, cloud:'synced',  thumb:['#c4d8a0','#2a3a1a'] },
];

const CloudDot = ({ state }) => {
  const c = { synced:'#6fb56a', pending:'#e0884a', local:'#8a857d' }[state];
  return <span title={`cloud: ${state}`} style={{ width:8, height:8, borderRadius:'50%', background:c, display:'inline-block' }}/>;
};

const ProjectThumb = ({ thumb, panels }) => (
  <div style={{
    width:'100%', aspectRatio:'4/3', background: thumb[0], position:'relative',
    border:'1.5px solid var(--ink)', borderRadius:'6px 4px 7px 5px / 5px 7px 4px 6px',
    overflow:'hidden',
  }}>
    {/* hand-drawn ish strokes */}
    <svg viewBox="0 0 200 150" preserveAspectRatio="none" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }}>
      <g fill="none" stroke={thumb[1]} strokeWidth="1.6" strokeLinecap="round">
        <path d="M30 110 Q 60 60 90 80 T 160 90"/>
        <circle cx="120" cy="55" r="14"/>
        <path d="M50 130 L 75 100"/>
        <path d="M150 50 L 175 35"/>
      </g>
    </svg>
    <span style={{
      position:'absolute', bottom:6, right:6, fontFamily:'Kalam', fontSize:10,
      background:'rgba(255,255,255,0.85)', padding:'1px 5px', borderRadius:8, border:'1px solid var(--ink)',
    }}>{panels} panels</span>
  </div>
);

const ProjectCard = ({ p }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="sk col" style={{ padding:8, gap:6, cursor:'pointer', position:'relative', transition:'transform .1s', transform: hover ? 'translateY(-2px)' : 'none' }}
    >
      <ProjectThumb thumb={p.thumb} panels={p.panels}/>
      <div className="row between center">
        <div className="col" style={{ gap:0, minWidth:0, flex:1 }}>
          <span className="row center gap-4" style={{ fontFamily:'Kalam', fontSize:13, fontWeight:600 }}>
            {p.starred && <span style={{ color:'#e0884a' }}>★</span>}
            <span className="grow nowrap" style={{ overflow:'hidden', textOverflow:'ellipsis' }}>{p.name}</span>
          </span>
          <span className="small text-mute row center gap-4">
            <CloudDot state={p.cloud}/> {p.updated}
          </span>
        </div>
        {hover && (
          <div className="row gap-3" onClick={(e) => e.stopPropagation()}>
            <Btn tiny title="Duplicate">⎘</Btn>
            <Btn tiny title="Delete">⌫</Btn>
          </div>
        )}
      </div>
    </div>
  );
};

const ProjectGallery = ({ open, onClose }) => {
  const [tab, setTab] = React.useState('all');
  const [view, setView] = React.useState('grid'); // grid | list
  const [q, setQ] = React.useState('');
  const filtered = PROJECTS.filter(p => {
    if (tab === 'starred' && !p.starred) return false;
    if (tab === 'local' && p.cloud !== 'local') return false;
    if (tab === 'cloud' && p.cloud === 'local') return false;
    if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  return (
    <ModalShell
      open={open} onClose={onClose}
      title="📁 My Projects"
      subtitle={`${filtered.length} of ${PROJECTS.length} · cloud-synced storyboard projects`}
      w={880} h={580}
      footer={
        <>
          <span className="small text-mute">
            <CloudDot state="synced"/> synced &nbsp;·&nbsp;
            <CloudDot state="pending"/> uploading &nbsp;·&nbsp;
            <CloudDot state="local"/> local-only
          </span>
          <div className="row gap-6">
            <Btn tiny>📥 Import .psd / .kpz</Btn>
            <Btn tiny kind="accent">＋ New project</Btn>
          </div>
        </>
      }
    >
      {/* Tabs + search + view toggle */}
      <div className="row between center pad-8 gap-8" style={{ borderBottom:'1px dashed var(--ink-soft)' }}>
        <div className="row gap-3" style={{ background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:8, padding:2 }}>
          {[
            { id:'all',     label:'All' },
            { id:'starred', label:'★ Starred' },
            { id:'cloud',   label:'☁ Cloud' },
            { id:'local',   label:'⌂ Local' },
          ].map(t => (
            <span key={t.id} onClick={() => setTab(t.id)} className="skbtn tiny"
              style={{ cursor:'pointer', background: tab===t.id ? 'var(--ink)' : 'transparent', color: tab===t.id ? 'var(--paper)' : 'var(--ink)', border:'none', borderRadius:6 }}
            >{t.label}</span>
          ))}
        </div>
        <div className="row gap-6 center">
          <div className="row center gap-4 sk" style={{ padding:'2px 8px', background:'var(--paper)' }}>
            <span style={{ fontFamily:'Kalam', fontSize:12, color:'var(--ink-mute)' }}>🔍</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects…"
              style={{ border:'none', outline:'none', background:'transparent', fontFamily:'Kalam', fontSize:12, width:160 }}/>
          </div>
          <div className="row gap-3" style={{ background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:8, padding:2 }}>
            {[ {id:'grid', l:'▦'}, {id:'list', l:'≣'} ].map(v => (
              <span key={v.id} onClick={() => setView(v.id)} className="skbtn tiny"
                style={{ cursor:'pointer', background: view===v.id ? 'var(--ink)' : 'transparent', color: view===v.id ? 'var(--paper)' : 'var(--ink)', border:'none', borderRadius:6 }}
              >{v.l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grow" style={{ overflow:'auto', padding:14 }}>
        {view === 'grid' ? (
          <div className="grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
            {/* New project tile */}
            <div className="sk col center" style={{ padding:8, gap:6, cursor:'pointer', minHeight:160, justifyContent:'center', alignItems:'center', borderStyle:'dashed' }}>
              <span style={{ fontSize:32, color:'var(--ink-mute)' }}>＋</span>
              <span style={{ fontFamily:'Kalam', fontSize:13, color:'var(--ink-soft)' }}>New project</span>
              <span className="small text-mute">blank · 1920×1080 · 8 panels</span>
            </div>
            {filtered.map(p => <ProjectCard key={p.id} p={p}/>)}
          </div>
        ) : (
          <div className="col" style={{ gap:0 }}>
            <div className="row pad-8 gap-8 small text-mute" style={{ borderBottom:'1px dashed var(--ink-soft)' }}>
              <span style={{ width:40 }}/>
              <span className="grow">Name</span>
              <span style={{ width:80 }}>Panels</span>
              <span style={{ width:120 }}>Updated</span>
              <span style={{ width:80 }}>Status</span>
              <span style={{ width:60 }}/>
            </div>
            {filtered.map(p => (
              <div key={p.id} className="row pad-8 gap-8 center" style={{ borderBottom:'1px dashed rgba(0,0,0,0.08)', cursor:'pointer' }}>
                <div style={{ width:40, height:30, background:p.thumb[0], border:'1px solid var(--ink)', borderRadius:3 }}/>
                <span className="grow row center gap-4" style={{ fontFamily:'Kalam', fontSize:13 }}>
                  {p.starred && <span style={{ color:'#e0884a' }}>★</span>} {p.name}
                </span>
                <span style={{ width:80, fontFamily:'Kalam', fontSize:12 }}>{p.panels}</span>
                <span style={{ width:120, fontFamily:'Kalam', fontSize:12 }}>{p.updated}</span>
                <span style={{ width:80 }} className="row center gap-4 small">
                  <CloudDot state={p.cloud}/> {p.cloud}
                </span>
                <div style={{ width:60 }} className="row gap-3"><Btn tiny>⎘</Btn><Btn tiny>⌫</Btn></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ModalShell>
  );
};

// ---------- T2.8 Settings modal ----------
const SHORTCUTS = [
  { group:'File',     items:[ ['New','⌘ N'], ['Open','⌘ O'], ['Save','⌘ S'], ['Export PNG','⌘ E'] ] },
  { group:'Edit',     items:[ ['Undo','⌘ Z'], ['Redo','⇧⌘ Z'], ['Cut','⌘ X'], ['Copy','⌘ C'], ['Paste','⌘ V'], ['Select All','⌘ A'] ] },
  { group:'Tools',    items:[ ['Brush','B'], ['Eraser','E'], ['Pencil','P'], ['Lasso','L'], ['Transform','T'], ['Picker','I'], ['Pan','space'] ] },
  { group:'Canvas',   items:[ ['Zoom in','⌘ +'], ['Zoom out','⌘ −'], ['Fit','⌘ 0'], ['100%','⌘ 1'], ['Strip ↔ Board','S'] ] },
  { group:'Animation',items:[ ['Play / pause','space'], ['Onion-skin','O'], ['Next frame','→'], ['Prev frame','←'] ] },
];

const SettingsModal = ({ open, onClose, settings, setSettings }) => {
  const [section, setSection] = React.useState('general');
  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));
  const SECTIONS = [
    { id:'general',   label:'General',   ic:'⚙' },
    { id:'theme',     label:'Theme',     ic:'◐' },
    { id:'shortcuts', label:'Shortcuts', ic:'⌘' },
    { id:'cloud',     label:'Cloud & autosave', ic:'☁' },
    { id:'audio',     label:'Audio',     ic:'🎤' },
    { id:'tablet',    label:'Tablet & input', ic:'✎' },
    { id:'about',     label:'About',     ic:'ⓘ' },
  ];
  return (
    <ModalShell open={open} onClose={onClose} title="Settings & preferences" w={780} h={540}
      footer={
        <>
          <span className="small text-mute">Changes save automatically to your account.</span>
          <div className="row gap-6"><Btn tiny>Reset to defaults</Btn><Btn tiny kind="accent" onClick={onClose}>Done</Btn></div>
        </>
      }
    >
      <div className="row grow" style={{ minHeight:0 }}>
        {/* Sidebar */}
        <div className="col" style={{ width:170, background:'var(--paper-2)', borderRight:'1.5px solid var(--ink)', padding:8, gap:2 }}>
          {SECTIONS.map(s => (
            <div key={s.id} onClick={() => setSection(s.id)}
              className="row center gap-6"
              style={{
                padding:'5px 8px', borderRadius:5, cursor:'pointer',
                background: section===s.id ? 'var(--ink)' : 'transparent',
                color: section===s.id ? 'var(--paper)' : 'var(--ink)',
                fontFamily:'Kalam', fontSize:12,
              }}
            >
              <span style={{ width:18, textAlign:'center' }}>{s.ic}</span>
              <span className="grow nowrap">{s.label}</span>
            </div>
          ))}
        </div>
        {/* Content */}
        <div className="grow" style={{ overflow:'auto', padding:18 }}>
          {section === 'general' && (
            <div className="col gap-8">
              <Row label="Default canvas size">
                <select className="sk-input">
                  <option>1920 × 1080 (HD)</option>
                  <option>3840 × 2160 (4K)</option>
                  <option>2480 × 3508 (A4 print)</option>
                  <option>Custom…</option>
                </select>
              </Row>
              <Row label="Default brush"><span className="tag">Pencil · 8px</span></Row>
              <Row label="Show pin annotations">
                <Toggle on={settings.pins} onClick={() => set('pins', !settings.pins)}/>
              </Row>
              <Row label="Confirm before deleting panels">
                <Toggle on={settings.confirmDelete} onClick={() => set('confirmDelete', !settings.confirmDelete)}/>
              </Row>
              <Row label="Language">
                <select className="sk-input"><option>English</option><option>हिन्दी</option><option>日本語</option><option>Español</option></select>
              </Row>
            </div>
          )}
          {section === 'theme' && (
            <div className="col gap-8">
              <Row label="Theme">
                <div className="row gap-4">
                  {[ {id:'light', l:'☀ Light'}, {id:'dark', l:'☾ Dark'}, {id:'auto', l:'⊙ Auto'} ].map(t => (
                    <span key={t.id} onClick={() => set('theme', t.id)} className="skbtn tiny"
                      style={{ cursor:'pointer', background: settings.theme===t.id ? 'var(--ink)' : 'var(--paper-2)', color: settings.theme===t.id ? 'var(--paper)' : 'var(--ink)' }}>{t.l}</span>
                  ))}
                </div>
              </Row>
              <Row label="Accent">
                <div className="row gap-4">
                  {['#ff7a45','#4a90e2','#7ed321','#e55353','#a763d8'].map(c => (
                    <span key={c} onClick={() => set('accent', c)} style={{ cursor:'pointer', width:22, height:22, borderRadius:'50%', background:c, border: settings.accent===c ? '2px solid var(--ink)' : '1px solid var(--ink-mute)' }}/>
                  ))}
                </div>
              </Row>
              <Row label="UI font size"><Slider pct={50}/></Row>
              <Row label="Paper texture"><Toggle on={settings.texture} onClick={() => set('texture', !settings.texture)}/></Row>
            </div>
          )}
          {section === 'shortcuts' && (
            <div className="col gap-12">
              {SHORTCUTS.map(g => (
                <div key={g.group} className="col gap-3">
                  <div className="label-cap">{g.group}</div>
                  <div className="col" style={{ background:'var(--paper-2)', border:'1px solid var(--ink-mute)', borderRadius:5, padding:'4px 8px' }}>
                    {g.items.map(([n, k]) => (
                      <div key={n} className="row between center" style={{ padding:'3px 0', borderBottom:'1px dashed rgba(0,0,0,0.08)', fontFamily:'Kalam', fontSize:12 }}>
                        <span>{n}</span>
                        <span className="row gap-3">{k.split(' ').map((piece, i) => <kbd key={i} style={{ background:'var(--paper)', border:'1px solid var(--ink)', borderRadius:3, padding:'1px 6px', fontFamily:'Kalam', fontSize:11 }}>{piece}</kbd>)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
          {section === 'cloud' && (
            <div className="col gap-8">
              <Row label="Auto-save"><Toggle on={settings.autosave} onClick={() => set('autosave', !settings.autosave)}/></Row>
              <Row label="Save interval">
                <div className="row gap-4">
                  {[15, 30, 60, 120].map(s => (
                    <span key={s} onClick={() => set('saveInterval', s)} className="skbtn tiny"
                      style={{ cursor:'pointer', background: settings.saveInterval===s ? 'var(--ink)' : 'var(--paper-2)', color: settings.saveInterval===s ? 'var(--paper)' : 'var(--ink)' }}>{s}s</span>
                  ))}
                </div>
              </Row>
              <Row label="Sync on open"><Toggle on={settings.syncOpen} onClick={() => set('syncOpen', !settings.syncOpen)}/></Row>
              <Row label="Cloud backups"><span className="tag">last: just now · 2.4 MB</span></Row>
              <Row label="Account">
                <div className="row gap-6 center">
                  <div style={{ width:24, height:24, borderRadius:'50%', background:'var(--accent)' }}/>
                  <span style={{ fontFamily:'Kalam', fontSize:12 }}>indal@kpz.studio</span>
                  <Btn tiny>Sign out</Btn>
                </div>
              </Row>
            </div>
          )}
          {section === 'audio' && (
            <div className="col gap-8">
              <Row label="Microphone">
                <select className="sk-input"><option>MacBook Pro Microphone</option><option>USB Mic (Audio-Technica)</option><option>System default</option></select>
              </Row>
              <Row label="Input level">
                <div className="row gap-4 center" style={{ flex:1 }}>
                  <div style={{ flex:1, height:8, background:'var(--paper-2)', border:'1px solid var(--ink)', borderRadius:4, position:'relative', overflow:'hidden' }}>
                    <div style={{ position:'absolute', left:0, top:0, bottom:0, width:'62%', background:'linear-gradient(90deg, #6fb56a, #e0884a 70%, #c4554d)' }}/>
                  </div>
                  <span className="small text-mute">−12 dB</span>
                </div>
              </Row>
              <Row label="Noise suppression"><Toggle on={settings.noiseSup} onClick={() => set('noiseSup', !settings.noiseSup)}/></Row>
              <Row label="Auto-trim silence"><Toggle on={settings.autoTrim} onClick={() => set('autoTrim', !settings.autoTrim)}/></Row>
              <Row label="Sample rate">
                <select className="sk-input"><option>44.1 kHz</option><option>48 kHz</option></select>
              </Row>
            </div>
          )}
          {section === 'tablet' && (
            <div className="col gap-8">
              <Row label="Pressure"><Slider pct={70}/></Row>
              <Row label="Smoothing"><Slider pct={40}/></Row>
              <Row label="Pen on touch"><Toggle on={settings.penTouch} onClick={() => set('penTouch', !settings.penTouch)}/></Row>
              <Row label="Two-finger gesture">
                <select className="sk-input"><option>Pan & zoom</option><option>Undo / redo</option><option>Disabled</option></select>
              </Row>
              <Row label="Calibrate stylus"><Btn tiny>Open calibration…</Btn></Row>
            </div>
          )}
          {section === 'about' && (
            <div className="col gap-6">
              <div style={{ fontFamily:'Caveat', fontSize:32 }}>KPZ Draw</div>
              <span className="small text-mute">Version 3.10.0 · main · 2026-05-08</span>
              <p style={{ fontFamily:'Kalam', fontSize:12, lineHeight:1.5, color:'var(--ink-soft)', maxWidth:380 }}>Browser-native storyboard tool — WebGL2 brush rasterizer, three-cache layer compositing, DPR-aware Retina rendering, Pressure-aware Pointer events.</p>
              <div className="row gap-6"><Btn tiny>Release notes</Btn><Btn tiny>Report a bug</Btn><Btn tiny>Open-source licenses</Btn></div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};

// Tiny form helpers
const Row = ({ label, children }) => (
  <div className="row between center" style={{ gap:14 }}>
    <span style={{ fontFamily:'Kalam', fontSize:13, color:'var(--ink-soft)', width:170 }}>{label}</span>
    <div className="row grow" style={{ justifyContent:'flex-start' }}>{children}</div>
  </div>
);
const Toggle = ({ on, onClick }) => (
  <span onClick={onClick} style={{
    cursor:'pointer', width:36, height:20, borderRadius:11, position:'relative',
    background: on ? 'var(--accent)' : 'var(--paper-2)', border:'1.5px solid var(--ink)',
    transition:'background .15s',
  }}>
    <span style={{ position:'absolute', top:1, left: on ? 17 : 1, width:14, height:14, borderRadius:'50%', background:'var(--paper)', border:'1px solid var(--ink)', transition:'left .15s' }}/>
  </span>
);

Object.assign(window, { ModalShell, ProjectGallery, SettingsModal });
