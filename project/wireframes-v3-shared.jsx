// wireframes-v3-shared.jsx — shared components for V3a/V3c

// ------- Save indicator (cloud icon: grey/orange/green) -------
const SaveIndicator = ({ state = 'saved' }) => {
  const cfg = {
    saved:   { color:'#6fb56a', bg:'#e8f4e6', label:'saved · 2s ago',   icon:'☁︎' },
    saving:  { color:'#e0884a', bg:'#fbe8d4', label:'saving…',          icon:'☁' },
    offline: { color:'#8a857d', bg:'#e8e6e0', label:'offline · local',  icon:'⚠' },
  }[state];
  return (
    <span
      className="row center gap-4"
      style={{
        padding:'2px 8px', borderRadius:14,
        background: cfg.bg, border:'1px solid var(--ink)',
        fontFamily:'Kalam', fontSize:11, color: cfg.color,
        cursor:'pointer',
      }}
      title="Save status — click for history"
    >
      <span style={{ fontSize:13, color: cfg.color }}>{cfg.icon}</span>
      <span style={{ color:'var(--ink-soft)' }}>{cfg.label}</span>
    </span>
  );
};

// ------- Topbar w/ mode toggle + save state cycle + profile dropdown -------
const V3Topbar = ({ mode, onMode, saveState, onCycleSave, view, onView, onOpenLibrary, embedded = false }) => {
  const [profileOpen, setProfileOpen] = React.useState(false);
  const profileRef = React.useRef(null);

  // Close on click-outside
  React.useEffect(() => {
    if (!profileOpen) return;
    const onDoc = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [profileOpen]);

  const PROFILE_ITEMS = [
    { ic:'👤', label:'Account settings' },
    { ic:'📁', label:'My projects' },
    { ic:'🌒', label:'Theme — Light' },
    { ic:'?',  label:'Help & shortcuts' },
    { divider:true },
    { ic:'⏻', label:'Sign out', danger:true },
  ];

  return (
    <div className="row pad-8 gap-8 center" style={{ borderBottom:'1.5px solid var(--ink)', background:'var(--paper)', position:'relative', zIndex:6, flexWrap:'nowrap', whiteSpace:'nowrap' }}>
      <div className="h-ink" style={{ fontSize:20, fontWeight:700 }}>KPZ</div>
      <span style={{ fontFamily:'Caveat', fontSize:18 }}>Mira & the Vault</span>
      <span onClick={onCycleSave} title="click to cycle states (demo)"><SaveIndicator state={saveState}/></span>
      {embedded && (
        <span title="App is running embedded in Wix — some features (mic, file system) may be limited" className="row center gap-3" style={{ background:'#e0e6f0', border:'1px solid var(--ink)', borderRadius:10, padding:'1px 7px', fontFamily:'Kalam', fontSize:11, color:'var(--ink-soft)' }}>
          <span>⌘</span>
          <span>embedded</span>
        </span>
      )}
      <div className="grow"/>
      <div className="row gap-3" style={{ background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:8, padding:2, flexShrink:0 }}>
        {[
          { id:'both',   label:'📖 Both' },
          { id:'canvas', label:'🎬 Canvas' },
          { id:'script', label:'📜 Script' },
        ].map(m => (
          <span
            key={m.id}
            onClick={() => onMode(m.id)}
            className="skbtn tiny"
            style={{ cursor:'pointer', background: mode===m.id ? 'var(--ink)' : 'transparent', color: mode===m.id ? 'var(--paper)' : 'var(--ink)', border:'none', borderRadius:6 }}
          >{m.label}</span>
        ))}
      </div>
      <div className="grow"/>
      {/* Board / Strip view toggle */}
      {mode !== 'script' && view !== undefined && (
        <div className="row gap-3" style={{ background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:8, padding:2, flexShrink:0 }} title="Switch between board (filmstrip) and vertical strip view">
          {[
            { id:'board', label:'▦ Board' },
            { id:'strip', label:'⌷ Strip' },
          ].map(v => (
            <span
              key={v.id}
              onClick={() => onView?.(v.id)}
              className="skbtn tiny"
              style={{ cursor:'pointer', background: view===v.id ? 'var(--ink)' : 'transparent', color: view===v.id ? 'var(--paper)' : 'var(--ink)', border:'none', borderRadius:6 }}
            >{v.label}</span>
          ))}
        </div>
      )}
      {onOpenLibrary && <Btn tiny onClick={onOpenLibrary} title="Browse reference library">📚 Library</Btn>}
      <Btn tiny kind="accent">☰ Menu</Btn>
      <div style={{ width:1, height:22, background:'var(--ink-mute)', margin:'0 4px' }} />
      <div
        ref={profileRef}
        onClick={() => setProfileOpen(o => !o)}
        className="row center gap-6"
        style={{ background: profileOpen ? 'var(--accent-soft)' : 'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:18, padding:'2px 8px', cursor:'pointer', position:'relative', flexShrink:0 }}
        title="Profile menu"
      >
        <div style={{ width:18, height:18, borderRadius:'50%', background:'var(--accent)' }} />
        <span style={{ fontFamily:'Kalam', fontSize:12 }}>Indal</span>
        <span style={{ fontFamily:'Kalam', fontSize:11, color:'var(--ink-mute)' }}>▾</span>
        {profileOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="sk col"
            style={{
              position:'absolute', top:'calc(100% + 6px)', right:0,
              minWidth:200, background:'var(--paper)', padding:'6px 4px',
              boxShadow:'2px 3px 0 rgba(0,0,0,0.06)', zIndex:50,
              fontFamily:'Kalam', fontSize:13,
            }}
          >
            {PROFILE_ITEMS.map((it, i) => it.divider ? (
              <div key={i} style={{ height:1, background:'rgba(0,0,0,0.12)', margin:'4px 6px' }}/>
            ) : (
              <div
                key={i}
                className="row center gap-8"
                style={{
                  padding:'5px 10px', borderRadius:5, cursor:'pointer',
                  color: it.danger ? '#c4554d' : 'var(--ink)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--paper-2)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                onClick={() => setProfileOpen(false)}
              >
                <span style={{ width:18, textAlign:'center' }}>{it.ic}</span>
                <span className="grow">{it.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ------- Vertical tool rail (left) — primary tools + storyboard extras -------
const PRIMARY_TOOLS = [
  { id:'brush',  ic:'🖌', label:'Brush' },
  { id:'pencil', ic:'✎',  label:'Pencil' },
  { id:'ink',    ic:'✐',  label:'Ink pen' },
  { id:'eraser', ic:'⌫',  label:'Eraser' },
  { id:'fill',   ic:'◐',  label:'Fill' },
  { id:'picker', ic:'◉',  label:'Picker' },
  { id:'lasso',  ic:'◌',  label:'Lasso' },
  { id:'text',   ic:'T',  label:'Text' },
  { id:'shape',  ic:'▢',  label:'Shape' },
  { id:'hand',   ic:'✋', label:'Pan' },
];
const EXTRA_TOOLS = [
  { id:'frame',     ic:'⎚',  label:'Panel frame' },
  { id:'speech',    ic:'💬', label:'Speech bubble' },
  { id:'tone',      ic:'░',  label:'Screen tone' },
  { id:'symmetry',  ic:'⫲',  label:'Symmetry' },
  { id:'perspective', ic:'△', label:'Perspective' },
  { id:'ruler',     ic:'📐', label:'Ruler' },
  { id:'guides',    ic:'≣',  label:'Guides' },
  { id:'snap',      ic:'◫',  label:'Snap' },
];

const ToolRail = ({ extrasOpen, setExtrasOpen, activeTool, onTool }) => {
  const Item = ({ t, dim }) => (
    <div
      onClick={() => onTool(t.id)}
      className="row center gap-6"
      style={{
        padding: extrasOpen ? '4px 6px' : '4px',
        borderRadius:6, cursor:'pointer',
        background: activeTool===t.id ? 'var(--ink)' : 'transparent',
        color:     activeTool===t.id ? 'var(--paper)' : (dim ? 'var(--ink-soft)' : 'var(--ink)'),
        justifyContent: extrasOpen ? 'flex-start' : 'center',
      }}
      title={t.label}
    >
      <span style={{ width:22, textAlign:'center', fontSize:16 }}>{t.ic}</span>
      {extrasOpen && <span className="grow nowrap" style={{ fontFamily:'Kalam', fontSize:12 }}>{t.label}</span>}
    </div>
  );
  return (
    <div className="col" style={{ width: extrasOpen ? 130 : 46, background:'var(--paper)', borderRight:'1.5px solid var(--ink)', transition:'width .15s', overflow:'hidden' }}>
      <div className="col" style={{ padding:'8px 6px', gap:5, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
        {PRIMARY_TOOLS.map(t => <Item key={t.id} t={t}/>)}
      </div>
      <div className="col" style={{ padding:'6px', gap:4 }}>
        {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>extras</div>}
        {EXTRA_TOOLS.map(t => <Item key={t.id} t={t} dim/>)}
      </div>
      <div className="grow"/>
      <div className="col" style={{ padding:'6px', gap:4, borderTop:'1px solid rgba(0,0,0,0.1)' }}>
        <div
          onClick={() => setExtrasOpen(o => !o)}
          className="row center gap-6"
          style={{ padding:'4px 6px', borderRadius:6, cursor:'pointer', justifyContent: extrasOpen ? 'flex-start' : 'center', color:'var(--ink-soft)' }}
          title={extrasOpen ? 'Collapse rail' : 'Expand rail'}
        >
          <span style={{ width:22, textAlign:'center', fontSize:14 }}>{extrasOpen ? '«' : '»'}</span>
          {extrasOpen && <span className="grow nowrap" style={{ fontFamily:'Kalam', fontSize:12 }}>collapse</span>}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { SaveIndicator, V3Topbar, ToolRail, PRIMARY_TOOLS, EXTRA_TOOLS });
