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
const V3Topbar = ({ mode, onMode, saveState, onCycleSave, view, onView, onOpenLibrary, onOpenGallery, onOpenSettings, theme }) => {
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
    { ic:'⚙', label:'Settings & preferences', action: onOpenSettings },
    { ic:'📁', label:'My projects',            action: onOpenGallery },
    { ic:'🌒', label:`Theme — ${theme === 'dark' ? 'Dark' : theme === 'auto' ? 'Auto' : 'Light'}`, action: onOpenSettings },
    { ic:'?',  label:'Help & shortcuts',       action: onOpenSettings },
    { divider:true },
    { ic:'⏻', label:'Sign out', danger:true },
  ];

  return (
    <div className="row pad-8 gap-8 center" style={{ borderBottom:'1.5px solid var(--ink)', background:'var(--paper)', position:'relative', zIndex:6, flexWrap:'nowrap', whiteSpace:'nowrap' }}>
      <div className="h-ink" style={{ fontSize:20, fontWeight:700 }}>KPZ</div>
      <span style={{ fontFamily:'Caveat', fontSize:18 }}>Mira & the Vault</span>
      <span onClick={onCycleSave} title="click to cycle states (demo)"><SaveIndicator state={saveState}/></span>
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
                onClick={() => { setProfileOpen(false); it.action && it.action(); }}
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
const SELECT_TOOLS = [
  { id:'select-rect', ic:'▭', label:'Marquee select' },
  { id:'select-free', ic:'⌒', label:'Free lasso' },
  { id:'transform',   ic:'⇲', label:'Transform' },
  { id:'magic-wand',  ic:'✦', label:'Magic wand' },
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

const SCRIPT_FORMAT_TOOLS = [
  { id:'bold',          ic:'B',  label:'Bold' },
  { id:'italic',        ic:'I',  label:'Italic' },
  { id:'underline',     ic:'U',  label:'Underline' },
  { id:'strike',        ic:'S',  label:'Strikethrough' },
];
const SCRIPT_BLOCK_TOOLS = [
  { id:'heading',  ic:'H',  label:'Heading' },
  { id:'subhead',  ic:'h',  label:'Subheading' },
  { id:'bullet',   ic:'•',  label:'Bullet list' },
  { id:'number',   ic:'1.', label:'Numbered list' },
  { id:'quote',    ic:'❝',  label:'Quote' },
];
const SCRIPT_SCREENPLAY_TOOLS = [
  { id:'slug',         ic:'🏷', label:'Scene heading' },
  { id:'action',       ic:'¶',  label:'Action' },
  { id:'character',    ic:'@',  label:'Character' },
  { id:'dialogue',     ic:'❞',  label:'Dialogue' },
  { id:'parenthetical',ic:'( )', label:'Parenthetical' },
  { id:'transition',   ic:'↦',  label:'Transition' },
];
const SCRIPT_TOOL_TOOLS = [
  { id:'note',     ic:'✎',  label:'Note / comment' },
  { id:'find',     ic:'⚲',  label:'Find & replace' },
  { id:'outline',  ic:'≣',  label:'Outline view' },
  { id:'wordcount',ic:'#',  label:'Word count' },
];

const ToolRail = ({ extrasOpen, setExtrasOpen, activeTool, onTool, scriptMode = false }) => {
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

  // SCRIPT MODE — script-related tools only
  if (scriptMode) {
    return (
      <div className="col" style={{ width: extrasOpen ? 150 : 46, background:'var(--paper)', borderRight:'1.5px solid var(--ink)', transition:'width .15s', overflow:'hidden' }}>
        <div className="col" style={{ padding:'8px 6px', gap:5, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
          {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>format</div>}
          {SCRIPT_FORMAT_TOOLS.map(t => <Item key={t.id} t={t}/>)}
        </div>
        <div className="col" style={{ padding:'6px', gap:4, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
          {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>blocks</div>}
          {SCRIPT_BLOCK_TOOLS.map(t => <Item key={t.id} t={t}/>)}
        </div>
        <div className="col" style={{ padding:'6px', gap:4, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
          {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>screenplay</div>}
          {SCRIPT_SCREENPLAY_TOOLS.map(t => <Item key={t.id} t={t}/>)}
        </div>
        <div className="col" style={{ padding:'6px', gap:4 }}>
          {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>tools</div>}
          {SCRIPT_TOOL_TOOLS.map(t => <Item key={t.id} t={t} dim/>)}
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
  }

  // DRAWING MODE — original drawing tools
  return (
    <div className="col" style={{ width: extrasOpen ? 130 : 46, background:'var(--paper)', borderRight:'1.5px solid var(--ink)', transition:'width .15s', overflow:'hidden' }}>
      <div className="col" style={{ padding:'8px 6px', gap:5, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
        {PRIMARY_TOOLS.map(t => <Item key={t.id} t={t}/>)}
      </div>
      <div className="col" style={{ padding:'6px', gap:4, borderBottom:'1px solid rgba(0,0,0,0.1)' }}>
        {extrasOpen && <div className="label-cap" style={{ padding:'2px 4px' }}>select / transform</div>}
        {SELECT_TOOLS.map(t => <Item key={t.id} t={t} dim/>)}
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

Object.assign(window, { SaveIndicator, V3Topbar, ToolRail, PRIMARY_TOOLS, SELECT_TOOLS, EXTRA_TOOLS, TransformOverlay, CollapsedRail });

// ------- Collapsed side-panel rail (slim 28px strip with vertical label + chevron) -------
function CollapsedRail({ side = 'left', label = 'Panel', icon = '≡', onExpand }) {
  const isLeft = side === 'left';
  return (
    <div
      onClick={onExpand}
      title={`Expand ${label}`}
      style={{
        width:30, flexShrink:0, cursor:'pointer',
        background:'var(--paper)',
        borderRight: isLeft ? '1.5px solid var(--ink)' : 'none',
        borderLeft:  isLeft ? 'none' : '1.5px solid var(--ink)',
        display:'flex', flexDirection:'column', alignItems:'center',
        padding:'10px 0', gap:8,
      }}
    >
      <span style={{ fontSize:14 }}>{isLeft ? '»' : '«'}</span>
      <span style={{ fontSize:14, marginTop:2 }}>{icon}</span>
      <span style={{
        fontFamily:'Kalam', fontSize:11, color:'var(--ink-soft)',
        writingMode:'vertical-rl', transform:'rotate(180deg)',
        marginTop:6, letterSpacing:0.3,
      }}>{label}</span>
    </div>
  );
}

// ------- Selection / transform overlay on canvas -------
function TransformOverlay({ tool }) {
  // Bounding box (relative to canvas %, top-left origin)
  const box = { x:32, y:24, w:42, h:48 }; // % of canvas
  const isLasso = tool === 'select-free';
  const isWand  = tool === 'magic-wand';
  const handle = (left, top, cursor='nwse-resize') => (
    <div style={{
      position:'absolute', left:`calc(${left}% - 4px)`, top:`calc(${top}% - 4px)`,
      width:8, height:8, background:'var(--paper)', border:'1.5px solid var(--ink)',
      borderRadius:1, cursor, zIndex:3,
    }}/>
  );
  return (
    <div style={{ position:'absolute', inset:8, pointerEvents:'none' }}>
      {isLasso ? (
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ width:'100%', height:'100%' }}>
          <path d="M50 30 Q 80 10 130 25 Q 165 45 150 90 Q 110 110 65 95 Q 30 70 50 30 Z"
            fill="rgba(255,122,69,0.08)" stroke="var(--accent)" strokeWidth="1.5"
            strokeDasharray="4 3" style={{ animation:'dash 1s linear infinite' }}/>
        </svg>
      ) : isWand ? (
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ width:'100%', height:'100%' }}>
          <path d="M40 40 L70 35 L100 45 L120 30 L140 50 L130 80 L90 95 L60 85 L45 65 Z"
            fill="rgba(74,144,226,0.10)" stroke="#4a90e2" strokeWidth="1.5"
            strokeDasharray="4 3"/>
        </svg>
      ) : (
        <>
          <div style={{
            position:'absolute',
            left:`${box.x}%`, top:`${box.y}%`,
            width:`${box.w}%`, height:`${box.h}%`,
            border:'1.5px solid var(--accent)', background:'rgba(255,122,69,0.06)',
            boxShadow:'0 0 0 1px rgba(0,0,0,0.05)',
          }}/>
          {/* corner + edge handles */}
          {handle(box.x, box.y, 'nwse-resize')}
          {handle(box.x + box.w, box.y, 'nesw-resize')}
          {handle(box.x, box.y + box.h, 'nesw-resize')}
          {handle(box.x + box.w, box.y + box.h, 'nwse-resize')}
          {handle(box.x + box.w/2, box.y, 'ns-resize')}
          {handle(box.x + box.w/2, box.y + box.h, 'ns-resize')}
          {handle(box.x, box.y + box.h/2, 'ew-resize')}
          {handle(box.x + box.w, box.y + box.h/2, 'ew-resize')}
          {/* rotate handle on top */}
          <div style={{
            position:'absolute',
            left:`calc(${box.x + box.w/2}% - 1px)`, top:`calc(${box.y}% - 18px)`,
            width:1, height:14, background:'var(--accent)',
          }}/>
          <div style={{
            position:'absolute',
            left:`calc(${box.x + box.w/2}% - 6px)`, top:`calc(${box.y}% - 28px)`,
            width:12, height:12, borderRadius:'50%',
            background:'var(--paper)', border:'1.5px solid var(--accent)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:9, color:'var(--accent)',
          }}>↻</div>
          {/* W / H readout */}
          <div style={{
            position:'absolute',
            left:`${box.x}%`, top:`calc(${box.y + box.h}% + 4px)`,
            background:'var(--ink)', color:'var(--paper)',
            padding:'1px 6px', borderRadius:3,
            fontFamily:'Kalam', fontSize:10,
          }}>{Math.round(box.w * 4.8)} × {Math.round(box.h * 3)} · 0°</div>
        </>
      )}
    </div>
  );
}
