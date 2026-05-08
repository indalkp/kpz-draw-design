// wireframes-v3-refs.jsx — Cast & References with original-style zoom (resizes whole tile)
//
// Zoom model — matches original kpz-draw:
//   • Sidebar header has a SINGLE master ZoomSlider that sets --ref-tile-h (CSS var) for the whole panel.
//   • At MIN: dense multi-column grid of tiny thumbs.
//   • As you slide up, the column count steps down: 4 → 3 → 2 → 1.
//   • At MAX: ONE tile per row, full panel width — exactly like the original where the side panel is fully utilised.
//   • Per-card sliders are removed (master controls everything, less UI clutter).
//   • Clicking any tile opens a fullscreen viewer (RefViewer) with pan + pinch-zoom.

const HoverIcon = ({ children, title, onClick }) => (
  <span
    onClick={onClick}
    className="row center"
    title={title}
    style={{
      width:22, height:22, borderRadius:'50%',
      background:'rgba(255,255,255,0.95)', border:'1px solid var(--ink)',
      fontSize:11, cursor:'pointer', boxShadow:'1px 1px 0 rgba(0,0,0,.15)',
      color:'var(--ink)',
    }}
  >{children}</span>
);

// ---- A tile that scales by container height (px), like the original ----
//      It is BIG when the slider is high — not a fixed thumbnail that internally zooms.
const RefTile = ({ label, active, color = '#e0d8d0', kind = 'cs', onOpen, height }) => (
  <div
    className={`ref-tile ${kind}`}
    onClick={onOpen}
    style={{
      height: height || 'var(--ref-tile-h, 90px)',
      width: '100%',
      background: color,
      outline: active ? '2px solid var(--accent)' : 'none', outlineOffset:1,
      position:'relative', overflow:'hidden', cursor:'pointer',
    }}
    title="Click to open"
  >
    {label && (
      <div style={{
        position:'absolute', left:0, right:0, bottom:0,
        background:'rgba(0,0,0,.55)', color:'#fff',
        fontFamily:'Kalam', fontSize:10, padding:'1px 4px',
      }}>{label}</div>
    )}
  </div>
);

// ---- Generic horizontal zoom slider ----
const ZoomSlider = ({ value, onChange, min = 60, max = 240, label = 'zoom' }) => {
  const handleClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const v = min + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (max - min);
    onChange(Math.round(v));
  };
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="row center gap-6" title={`Resize ${label} tiles`}>
      <span style={{ fontSize:11, color:'var(--ink-mute)' }}>⊖</span>
      <div onClick={handleClick} className="slider" style={{ flex:1, cursor:'pointer' }}>
        <div className="knob" style={{ left:`calc(${pct}% - 7px)` }}/>
      </div>
      <span style={{ fontSize:11, color:'var(--ink-mute)' }}>⊕</span>
      <span className="small text-mute" style={{ minWidth:38, textAlign:'right', fontFamily:'Kalam' }}>{value}px</span>
    </div>
  );
};

// ---- Single character card — slider sets that card's tile height ----
const CharCard = ({ char, expanded, onToggle, openProfile, onOpenProfile, tileH, setTileH, onOpenTile, masterTileH }) => {
  const cardH = tileH ?? masterTileH;
  return (
    <div
      className="sk pad-8 col gap-6"
      style={{
        borderColor: expanded ? 'var(--accent)' : 'var(--ink)',
        borderWidth: expanded ? 2 : 1.5,
        background:'var(--paper)',
        '--ref-tile-h': cardH + 'px',
      }}
    >
      {/* Header */}
      <div className="row between center" onClick={onToggle} style={{ cursor:'pointer' }}>
        <div className="row gap-6 center">
          <span style={{ fontSize:16 }}>{char.icon}</span>
          <span className="h-hand" style={{ fontSize:15 }}>{char.name}</span>
          <span className="tag smaller">{char.poses} poses</span>
        </div>
        <div className="row gap-3 center">
          <HoverIcon title="Open profile" onClick={(e) => { e.stopPropagation(); onOpenProfile(); }}>✎</HoverIcon>
          <HoverIcon title="Open on canvas">↗</HoverIcon>
          <span style={{ fontSize:12, color:'var(--ink-mute)', padding:'0 2px' }}>{expanded ? '▾' : '▸'}</span>
        </div>
      </div>



      {/* Pose grid — each tile uses the resolved tile height. Columns adapt to slider. */}
      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: cardH < 100 ? 'repeat(4, 1fr)' : cardH < 150 ? 'repeat(3, 1fr)' : cardH < 220 ? 'repeat(2, 1fr)' : '1fr',
        }}
      >
        {Array.from({ length: expanded ? char.poses : Math.min(char.poses, 3) }).map((_, i) => (
          <RefTile
            key={i}
            label={char.poseLabels?.[i]}
            active={i === 0 && expanded}
            color={char.tone}
            kind="cs"
            onOpen={() => onOpenTile?.({ char, idx:i, label: char.poseLabels?.[i] })}
          />
        ))}
        {expanded && (
          <div
            className="ref-tile sk-dash"
            style={{
              height:'var(--ref-tile-h, 90px)',
              background:'transparent',
              display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column',
            }}
          >
            <span style={{ fontSize:18, color:'var(--ink-soft)' }}>+</span>
            <span className="small text-mute" style={{ fontFamily:'Kalam' }}>pose</span>
          </div>
        )}
      </div>

      {/* Palette */}
      <div className="row gap-4 center">
        {char.palette.map(c => <Sw key={c} c={c}/>)}
        {expanded && <span className="skbtn tiny" title="Add swatch">+</span>}
        <div className="grow"/>
        {expanded && <span className="skbtn tiny" title="Use as brush colors">→ swatches</span>}
      </div>

      {/* Profile accordion */}
      {expanded && openProfile && (
        <div className="col gap-4 pad-8" style={{ background:'var(--paper-2)', borderRadius:5, border:'1px dashed var(--ink-soft)' }}>
          <div className="col gap-3"><span className="label-cap">role</span><span style={{ fontFamily:'Kalam', fontSize:12 }}>{char.role}</span></div>
          <div className="col gap-3"><span className="label-cap">voice</span><span style={{ fontFamily:'Kalam', fontSize:12, lineHeight:1.35 }}>{char.voice}</span></div>
          <div className="col gap-3"><span className="label-cap">wants / fears</span><span style={{ fontFamily:'Kalam', fontSize:12, lineHeight:1.35 }}>{char.wants} <span className="text-mute">·</span> {char.fears}</span></div>
          <div className="col gap-3">
            <span className="label-cap">appears in</span>
            <div className="row gap-3" style={{ flexWrap:'wrap' }}>
              {char.beats.map(b => <span key={b} className="tag acc">Beat {b}</span>)}
              <span className="tag" style={{ borderStyle:'dashed' }}>+</span>
            </div>
          </div>
        </div>
      )}
      {expanded && (
        <div className="row gap-4">
          <Btn tiny onClick={onOpenProfile}>{openProfile ? '▴ hide profile' : '▾ profile'}</Btn>
          <Btn tiny>↗ edit on canvas</Btn>
        </div>
      )}
    </div>
  );
};

const CHARS = [
  { id:'mira', icon:'👤', name:'Mira',           poses:5, poseLabels:['front','3/4','side','back','action'],
    tone:'#e0d8d0', palette:['#3a2a1a','#c97244','#e8d8c4','#7a4a2a'],
    role:'Thief, ex-engineer', voice:'Dry, low-key. Clipped half-sentences.',
    wants:'Find her brother', fears:'Being seen', beats:[1,3,5] },
  { id:'park', icon:'👤', name:'Detective Park', poses:3, poseLabels:['stand','run','aim'],
    tone:'#d8dde0', palette:['#2a3a4a','#4a5a6a','#c8d0d8'],
    role:'Cop chasing Mira', voice:'Patient, tired.',
    wants:'Closure', fears:'Failing again', beats:[2,4,6] },
  { id:'reza', icon:'👤', name:'Reza',           poses:2, poseLabels:['neutral','smile'],
    tone:'#e6dcd0', palette:['#5a4a3a','#a07050','#e8d8c4'],
    role:'Hacker, fence', voice:'Quick, friendly.',
    wants:'Get paid', fears:'Getting caught', beats:[3] },
];

// ---- Fullscreen ref viewer (mimics original ref-viewer.js: pan/zoom) ----
const RefViewer = ({ open, onClose, payload }) => {
  const [scale, setScale] = React.useState(1);
  const [pos, setPos] = React.useState({ x:0, y:0 });
  const drag = React.useRef(null);

  React.useEffect(() => { if (open) { setScale(1); setPos({ x:0, y:0 }); } }, [open, payload]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setScale(s => Math.min(8, s * 1.25));
      if (e.key === '-' || e.key === '_') setScale(s => Math.max(0.1, s * 0.8));
      if (e.key === '0') { setScale(1); setPos({ x:0, y:0 }); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !payload) return null;
  const { char, idx, label } = payload;
  const onWheel = (e) => {
    e.preventDefault();
    const f = e.deltaY < 0 ? 1.12 : 0.89;
    setScale(s => Math.max(0.1, Math.min(8, s * f)));
  };
  const onDown = (e) => { drag.current = { sx:e.clientX, sy:e.clientY, ox:pos.x, oy:pos.y }; };
  const onMove = (e) => { if (!drag.current) return; setPos({ x: drag.current.ox + (e.clientX - drag.current.sx), y: drag.current.oy + (e.clientY - drag.current.sy) }); };
  const onUp = () => { drag.current = null; };

  return (
    <div
      onClick={onClose}
      style={{
        position:'absolute', inset:0, background:'rgba(0,0,0,0.78)',
        zIndex:200, display:'flex', flexDirection:'column',
      }}
    >
      {/* Top bar */}
      <div className="row between center" onClick={e => e.stopPropagation()} style={{ background:'var(--paper)', padding:'6px 10px', borderBottom:'1.5px solid var(--ink)' }}>
        <div className="row gap-6 center">
          <span className="h-hand" style={{ fontSize:14 }}>{char?.name} · {label || `pose ${idx+1}`}</span>
          <span className="tag smaller">{idx+1} / {char?.poses}</span>
        </div>
        <div className="row gap-3 center">
          <Btn tiny onClick={() => setScale(s => Math.max(0.1, s * 0.8))}>−</Btn>
          <span className="small text-mute" style={{ minWidth:48, textAlign:'center', fontFamily:'Kalam' }}>{Math.round(scale*100)}%</span>
          <Btn tiny onClick={() => setScale(s => Math.min(8, s * 1.25))}>+</Btn>
          <Btn tiny onClick={() => { setScale(1); setPos({ x:0, y:0 }); }}>fit</Btn>
          <div style={{ width:1, height:18, background:'var(--ink-mute)', margin:'0 4px' }}/>
          <Btn tiny title="Pick color from this ref">◉ pick</Btn>
          <Btn tiny title="Set as canvas overlay">↗ use</Btn>
          <Btn tiny onClick={onClose}>✕</Btn>
        </div>
      </div>

      {/* Stage */}
      <div
        onClick={e => e.stopPropagation()}
        onWheel={onWheel}
        onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
        style={{ flex:1, position:'relative', overflow:'hidden', cursor: drag.current ? 'grabbing' : 'grab' }}
      >
        <div
          className={`ref-tile ${'cs'}`}
          style={{
            position:'absolute', left:'50%', top:'50%',
            width: 360 * scale, height: 480 * scale,
            transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
            background: char?.tone || '#e0d8d0',
            transition: drag.current ? 'none' : 'width .12s, height .12s',
          }}
        />
        {/* hint overlay */}
        <div style={{ position:'absolute', left:14, bottom:10, color:'#fff', fontFamily:'Kalam', fontSize:11, opacity:0.75 }}>
          Drag to pan · scroll to zoom · 0 = fit · esc to close
        </div>
      </div>

      {/* Pose strip — switch poses without leaving viewer */}
      <div onClick={e => e.stopPropagation()} className="row center gap-4" style={{ background:'var(--paper)', padding:'6px 10px', borderTop:'1.5px solid var(--ink)' }}>
        {Array.from({ length: char.poses }).map((_, i) => (
          <div
            key={i}
            onClick={() => { /* swap pose */ }}
            className="ref-tile cs"
            style={{ width:38, height:50, outline: i===idx ? '2px solid var(--accent)' : 'none', cursor:'pointer', background:char.tone }}
          />
        ))}
        <span className="skbtn tiny">+</span>
      </div>
    </div>
  );
};

// ---- Sidebar ----
const RefsSidebar = ({ onCollapse }) => {
  const [tab, setTab] = React.useState('cast');
  const [expandedId, setExpandedId] = React.useState('mira');
  const [openProfile, setOpenProfile] = React.useState(true);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Master tile height — shared by every card unless that card overrides it.
  const [masterTileH, setMasterTileH] = React.useState(110);
  const [tileOverrides, setTileOverrides] = React.useState({});
  const setOverride = (id, v) => setTileOverrides(o => ({ ...o, [id]: v }));

  // Viewer
  const [viewer, setViewer] = React.useState(null); // { char, idx, label }

  const TABS = [
    { id:'cast',      label:'Cast',  count:CHARS.length },
    { id:'locations', label:'Loc',   count:3 },
    { id:'props',     label:'Props', count:7 },
    { id:'mood',      label:'Mood',  count:5 },
  ];

  return (
    <div className="col" style={{ width: 290, borderRight:'1.5px solid var(--ink)', background:'var(--paper)', position:'relative' }}>
      {/* === COMPACT HEADER === */}
      <div className="col gap-4" style={{ padding:'8px 10px 6px', borderBottom:'1.5px solid var(--ink)' }}>

        {/* Row 1: tabs + actions OR search input (when active) */}
        {searchOpen ? (
          <div className="row center gap-6" style={{ height:26 }}>
            <span style={{ fontSize:11 }}>🔍</span>
            <input
              autoFocus
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search cast, locations, props…"
              style={{
                flex:1, border:'none', outline:'none', background:'transparent',
                fontFamily:'Kalam', fontSize:13, color:'var(--ink)',
              }}
            />
            <span
              onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
              title="Close search (Esc)"
              style={{ cursor:'pointer', fontSize:11, color:'var(--ink-mute)', padding:'0 4px' }}
            >×</span>
          </div>
        ) : (
          <div className="row between center" style={{ height:26 }}>
            <div className="row gap-2" style={{ flex:1, minWidth:0 }}>
              {TABS.map(t => (
                <span
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{
                    fontFamily:'Kalam', fontSize:12, padding:'3px 8px',
                    borderRadius:4, cursor:'pointer', whiteSpace:'nowrap',
                    background: tab===t.id ? 'var(--ink)' : 'transparent',
                    color: tab===t.id ? '#fff' : 'var(--ink)',
                    border: tab===t.id ? '1px solid var(--ink)' : '1px solid transparent',
                  }}
                >
                  {t.label} <span style={{ opacity:.55, fontSize:10 }}>{t.count}</span>
                </span>
              ))}
            </div>
            <div className="row gap-1 center" style={{ flexShrink:0 }}>
              <span title="Search" onClick={() => setSearchOpen(true)} style={{ cursor:'pointer', padding:'2px 5px', fontSize:12, color:'var(--ink-soft)' }}>🔍</span>
              <span title="Add new" style={{ cursor:'pointer', padding:'2px 6px', fontSize:14, fontWeight:600, color:'#fff', background:'var(--accent)', borderRadius:4, lineHeight:1, border:'1px solid var(--ink)' }}>＋</span>
              {onCollapse && <span title="Collapse panel" onClick={onCollapse} style={{ cursor:'pointer', padding:'2px 5px', fontSize:11, color:'var(--ink-soft)' }}>«</span>}
            </div>
          </div>
        )}

        {/* Row 2: zoom slider (compact, slider component shows value itself) */}
        <div className="row gap-6 center" style={{ height:18 }}>
          <span className="label-cap" style={{ fontSize:9, opacity:.6 }}>size</span>
          <div style={{ flex:1 }}>
            <ZoomSlider
              value={masterTileH}
              onChange={(v) => { setMasterTileH(v); setTileOverrides({}); }}
              min={60} max={320}
            />
          </div>
        </div>
      </div>

      {/* Body */}
      <div
        className="col gap-8 pad-10"
        style={{ overflow:'auto', flex:1, minHeight:0, '--ref-tile-h': masterTileH + 'px' }}
      >
        {tab === 'cast' && (
          <>
            {CHARS.map(c => (
              <CharCard
                key={c.id}
                char={c}
                expanded={expandedId === c.id}
                onToggle={() => setExpandedId(expandedId === c.id ? null : c.id)}
                openProfile={openProfile}
                onOpenProfile={() => setOpenProfile(p => !p)}
                tileH={tileOverrides[c.id]}
                setTileH={(v) => setOverride(c.id, v)}
                masterTileH={masterTileH}
                onOpenTile={setViewer}
              />
            ))}
            <div className="sk-dash pad-10 col center" style={{ alignItems:'center', cursor:'pointer' }}>
              <span style={{ fontFamily:'Caveat', fontSize:18, color:'var(--ink-mute)' }}>+ New character</span>
            </div>
          </>
        )}

        {tab === 'locations' && (
          <>
            {[
              { name:'Vault — interior', tags:['INT','night','cold'], img:'#cfd8d8' },
              { name:'Rooftop',          tags:['EXT','night','rain'], img:'#444a55' },
              { name:'Subway tunnel',    tags:['INT','night'],         img:'#5a4844' },
            ].map(L => (
              <div key={L.name} className="sk pad-8 col gap-5">
                <div className="row between center">
                  <div className="row gap-6 center">
                    <span style={{ fontSize:14 }}>📍</span>
                    <span className="h-hand" style={{ fontSize:14 }}>{L.name}</span>
                  </div>
                  <div className="row gap-3"><HoverIcon title="Edit">✎</HoverIcon><HoverIcon title="Open in canvas">↗</HoverIcon></div>
                </div>
                <div className="row gap-3" style={{ flexWrap:'wrap' }}>
                  {L.tags.map((t,i) => <span key={t} className={`tag smaller ${i===0?'fill':''}`}>{t}</span>)}
                </div>
                <div
                  className="ref-tile loc"
                  onClick={() => setViewer({ char:{ name:L.name, poses:1, tone:L.img }, idx:0, label:'wide' })}
                  style={{ height: 'var(--ref-tile-h, 90px)', background:L.img, cursor:'pointer' }}
                />
              </div>
            ))}
            <div className="sk-dash pad-10 col center" style={{ alignItems:'center' }}>
              <span style={{ fontFamily:'Caveat', fontSize:18, color:'var(--ink-mute)' }}>+ New location</span>
            </div>
          </>
        )}

        {tab === 'props' && (
          <div className="grid gap-6" style={{ gridTemplateColumns: masterTileH < 100 ? '1fr 1fr 1fr' : masterTileH < 200 ? '1fr 1fr' : '1fr' }}>
            {[
              { name:'Brass ring',  desc:'Mira\'s. Heirloom.' },
              { name:'Vent tool',   desc:'Custom. Folding.' },
              { name:'Earpiece',    desc:'Black market.' },
              { name:'Vault key',   desc:'Magnetic strip.' },
            ].map(p => (
              <div key={p.name} className="sk pad-6 col gap-4 relative">
                <div
                  className="ref-tile prop"
                  onClick={() => setViewer({ char:{ name:p.name, poses:1, tone:'#e0e6f0' }, idx:0, label:'prop' })}
                  style={{ height:'var(--ref-tile-h, 90px)', cursor:'pointer' }}
                />
                <div className="row between center">
                  <span className="h-hand" style={{ fontSize:13 }}>{p.name}</span>
                  <HoverIcon title="Edit">✎</HoverIcon>
                </div>
                <span className="small text-soft" style={{ fontFamily:'Kalam' }}>{p.desc}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'mood' && (
          <>
            <div className="grid gap-6" style={{ gridTemplateColumns: masterTileH < 100 ? '1fr 1fr 1fr' : masterTileH < 200 ? '1fr 1fr' : '1fr' }}>
              {[1,2,3,4].map(i => (
                <div
                  key={i}
                  onClick={() => setViewer({ char:{ name:`Mood ${i}`, poses:1, tone:'#f0e0e9' }, idx:0, label:'mood' })}
                  className="ref-tile mood relative"
                  style={{ height:'var(--ref-tile-h, 90px)', cursor:'pointer' }}
                >
                  <div style={{ position:'absolute', top:4, right:4 }} onClick={e => e.stopPropagation()}><HoverIcon title="Edit">✎</HoverIcon></div>
                </div>
              ))}
            </div>
            <div className="sk pad-8 col gap-4">
              <span className="label-cap">overall palette</span>
              <div className="row gap-4 center">
                <Sw c="#1a1a2a"/><Sw c="#3a2a3a"/><Sw c="#c97244"/><Sw c="#e8d8c4"/>
                <span className="skbtn tiny">+</span>
              </div>
            </div>
          </>
        )}
      </div>

      <RefViewer open={!!viewer} payload={viewer} onClose={() => setViewer(null)}/>
    </div>
  );
};

Object.assign(window, { RefsSidebar, ZoomSlider, CharCard, HoverIcon, RefViewer });
