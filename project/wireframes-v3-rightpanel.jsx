// wireframes-v3-rightpanel.jsx — Layers (groups + blend + mask) + Script panel w/ tool rail

const ScriptToolRail = ({ expanded, setExpanded }) => {
  const FORMAT = [
    { ic:'B', label:'Bold',      bold:true },
    { ic:'I', label:'Italic',    italic:true },
    { ic:'U', label:'Underline', underline:true },
    { ic:'S', label:'Strike',    strike:true },
  ];
  const STRUCT = [
    { ic:'¶',  label:'Scene heading' },
    { ic:'❝',  label:'Dialogue' },
    { ic:'( )', label:'Parenthetical' },
    { ic:'※',  label:'Action' },
    { ic:'•',  label:'Beat marker' },
  ];
  const UTIL = [
    { ic:'🔍', label:'Find' },
    { ic:'⤢',  label:'Link to panel' },
    { ic:'A+', label:'Larger text' },
    { ic:'A−', label:'Smaller text' },
  ];
  const Item = ({ ic, label, bold, italic, underline, strike }) => (
    <div className="row center gap-6" style={{
      padding: expanded ? '4px 6px' : '4px',
      borderRadius:5, cursor:'pointer',
      justifyContent: expanded ? 'flex-start' : 'center',
      color:'var(--ink-soft)',
    }} title={label}>
      <span style={{
        width:22, textAlign:'center', fontSize:13,
        fontWeight: bold ? 700 : 500,
        fontStyle: italic ? 'italic' : 'normal',
        textDecoration: underline ? 'underline' : (strike ? 'line-through' : 'none'),
        fontFamily:'Kalam, sans-serif',
      }}>{ic}</span>
      {expanded && <span className="grow nowrap" style={{ fontFamily:'Kalam', fontSize:11 }}>{label}</span>}
    </div>
  );
  return (
    <div className="col" style={{
      width: expanded ? 110 : 28, background:'#fffaf0',
      borderRight:'1px dashed var(--ink-soft)', transition:'width .15s', overflow:'hidden',
    }}>
      <div onClick={() => setExpanded(e => !e)} className="row center" style={{
        padding:'4px 4px', cursor:'pointer', fontSize:11, color:'var(--ink-mute)',
        borderBottom:'1px dashed var(--ink-soft)',
        justifyContent: expanded ? 'space-between' : 'center', fontFamily:'Kalam',
      }} title={expanded ? 'Collapse' : 'Expand'}>
        {expanded && <span style={{ fontSize:10, letterSpacing:1, textTransform:'uppercase' }}>script</span>}
        <span>{expanded ? '«' : '»'}</span>
      </div>
      <div className="col" style={{ padding:'4px 3px', gap:2 }}>{FORMAT.map(t => <Item key={t.label} {...t}/>)}</div>
      <div style={{ height:1, background:'rgba(0,0,0,0.1)', margin:'2px 6px' }}/>
      <div className="col" style={{ padding:'4px 3px', gap:2 }}>{STRUCT.map(t => <Item key={t.label} {...t}/>)}</div>
      <div style={{ height:1, background:'rgba(0,0,0,0.1)', margin:'2px 6px' }}/>
      <div className="col" style={{ padding:'4px 3px', gap:2 }}>{UTIL.map(t => <Item key={t.label} {...t}/>)}</div>
    </div>
  );
};

// ----- Blend modes (subset of Photoshop list, organized) -----
const BLEND_MODES = [
  { group:'Normal',  modes:['Normal', 'Dissolve'] },
  { group:'Darken',  modes:['Multiply', 'Linear burn', 'Color burn'] },
  { group:'Lighten', modes:['Screen', 'Add', 'Color dodge'] },
  { group:'Contrast',modes:['Overlay', 'Soft light', 'Hard light'] },
  { group:'Comparative',modes:['Difference', 'Exclusion'] },
  { group:'Component',modes:['Hue','Saturation','Color','Luminosity'] },
];

const BlendDropdown = ({ value, onChange, onClose }) => (
  <div onClick={(e) => e.stopPropagation()}
    className="sk col"
    style={{
      position:'absolute', top:'100%', left:0, right:0, marginTop:4,
      background:'var(--paper)', maxHeight:240, overflow:'auto',
      zIndex:30, fontFamily:'Kalam', fontSize:11,
    }}
  >
    {BLEND_MODES.map(g => (
      <div key={g.group}>
        <div className="label-cap" style={{ padding:'4px 8px', background:'var(--paper-2)' }}>{g.group}</div>
        {g.modes.map(m => (
          <div key={m}
            onClick={() => { onChange(m); onClose(); }}
            className="row between center"
            style={{
              padding:'4px 10px', cursor:'pointer',
              background: value === m ? 'var(--accent-soft)' : 'transparent',
            }}
            onMouseEnter={(e) => { if (value !== m) e.currentTarget.style.background = 'var(--paper-2)'; }}
            onMouseLeave={(e) => { if (value !== m) e.currentTarget.style.background = 'transparent'; }}
          >
            <span>{m}</span>
            {value === m && <span style={{ color:'var(--accent)' }}>✓</span>}
          </div>
        ))}
      </div>
    ))}
  </div>
);

// ----- Single layer row -----
const LayerRow = ({ L, depth, isActive, onSelect, onToggleVis, onToggleLock, onAddMask, onToggleClip, onRemove, onRename }) => {
  const [editing, setEditing] = React.useState(false);
  const [name, setName] = React.useState(L.name);
  const commit = () => { setEditing(false); onRename(L.id, name || L.name); };

  return (
    <div
      onClick={() => onSelect(L.id)}
      onDoubleClick={() => setEditing(true)}
      className={`layer-row ${isActive ? 'active' : ''}`}
      style={{
        cursor:'pointer', display:'flex', alignItems:'center', gap:5,
        padding:'4px 5px',
        paddingLeft: 5 + depth * 12,
        background: isActive ? 'var(--accent-soft)' : 'transparent',
        borderRadius:4,
        position:'relative',
      }}
    >
      {L.clipped && <span style={{ position:'absolute', left: depth * 12, top:0, bottom:0, width:2, background:'var(--accent)' }}/>}
      <span onClick={(e) => { e.stopPropagation(); onToggleVis(L.id); }} title={L.visible ? 'Hide' : 'Show'}
        style={{ width:14, textAlign:'center', cursor:'pointer', opacity: L.visible ? 1 : 0.35 }}>{L.visible ? '👁' : '◌'}</span>
      <span onClick={(e) => { e.stopPropagation(); onToggleLock(L.id); }} title={L.locked ? 'Unlock' : 'Lock'}
        style={{ width:12, textAlign:'center', cursor:'pointer', fontSize:11, opacity: L.locked ? 1 : 0.35 }}>{L.locked ? '🔒' : '🔓'}</span>
      {/* Thumbnail */}
      <div style={{
        width:22, height:18, border:'1px solid var(--ink)', borderRadius:3,
        background: L.kind === 'group' ? 'transparent' : (L.thumbColor || '#f6efe2'),
        position:'relative', flexShrink:0,
        backgroundImage: L.kind === 'group' ? 'repeating-linear-gradient(45deg, transparent 0 3px, rgba(0,0,0,0.1) 3px 4px)' : undefined,
      }}>
        {L.mask && <div style={{ position:'absolute', right:-3, top:-2, width:10, height:10, border:'1px solid var(--ink)', borderRadius:2, background:'#fff' }}/>}
      </div>
      {editing ? (
        <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onBlur={commit}
          onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') { setEditing(false); setName(L.name); } }}
          onClick={(e) => e.stopPropagation()}
          style={{ flex:1, border:'1px solid var(--ink)', borderRadius:3, padding:'1px 4px', fontFamily:'Kalam', fontSize:12, background:'var(--paper)' }}/>
      ) : (
        <span className="grow nowrap" style={{ overflow:'hidden', textOverflow:'ellipsis', fontFamily:'Kalam', fontSize:12, fontStyle: L.kind === 'group' ? 'italic' : 'normal' }}>{L.name}</span>
      )}
      {L.blend && L.blend !== 'Normal' && (
        <span className="small" style={{ color:'var(--ink-mute)', fontSize:9, fontFamily:'Kalam' }}>{L.blend.slice(0,3)}</span>
      )}
      <span className="small text-mute" style={{ minWidth:24, textAlign:'right', fontSize:10 }}>{L.opacity}%</span>
    </div>
  );
};

// ----- Recursive layer tree -----
const renderLayers = (layers, depth, props) =>
  layers.map(L => (
    <React.Fragment key={L.id}>
      <LayerRow L={L} depth={depth} isActive={props.activeId === L.id} {...props} onSelect={props.onSelect}/>
      {L.kind === 'group' && L.expanded !== false && L.children && renderLayers(L.children, depth + 1, props)}
    </React.Fragment>
  ));

const LayerPanel = ({ layers, setLayers, activeId, setActiveId, onCollapse }) => {
  const [blendOpen, setBlendOpen] = React.useState(false);

  // helper: find + update layer in tree
  const update = (id, fn) => {
    const walk = (list) => list.map(L => {
      if (L.id === id) return fn(L);
      if (L.children) return { ...L, children: walk(L.children) };
      return L;
    });
    setLayers(walk(layers));
  };
  const findActive = () => {
    const walk = (list) => {
      for (const L of list) {
        if (L.id === activeId) return L;
        if (L.children) { const r = walk(L.children); if (r) return r; }
      }
      return null;
    };
    return walk(layers) || layers[0];
  };
  const active = findActive();

  const props = {
    activeId,
    onSelect: setActiveId,
    onToggleVis:  (id) => update(id, L => ({ ...L, visible: !L.visible })),
    onToggleLock: (id) => update(id, L => ({ ...L, locked: !L.locked })),
    onAddMask:    (id) => update(id, L => ({ ...L, mask: true })),
    onToggleClip: (id) => update(id, L => ({ ...L, clipped: !L.clipped })),
    onRename:     (id, name) => update(id, L => ({ ...L, name })),
  };

  return (
    <div className="pad-8 col gap-4" style={{ borderBottom:'1.5px solid var(--ink)' }}>
      <div className="row between center gap-6">
        <div className="row gap-4 center" style={{ minWidth:0 }}>
          {onCollapse && (
            <span onClick={onCollapse} title="Collapse panel"
              style={{ cursor:'pointer', fontSize:13, color:'var(--ink-soft)', lineHeight:1 }}>»</span>
          )}
          <span className="h-ink" style={{ fontSize:18 }}>Layers</span>
        </div>
        <div className="row gap-4 center">
          <Btn tiny title="New layer">＋</Btn>
          <Btn tiny title="New group">▢</Btn>
          <Btn tiny title="Duplicate">⎘</Btn>
          <Btn tiny title="Delete">🗑</Btn>
        </div>
      </div>

      {/* Blend mode + opacity for active layer */}
      <div className="row gap-4 center" style={{ position:'relative' }}>
        <div
          onClick={() => setBlendOpen(o => !o)}
          className="row between center grow"
          style={{
            padding:'2px 6px', background:'var(--paper-2)', border:'1px solid var(--ink)',
            borderRadius:4, cursor:'pointer', fontFamily:'Kalam', fontSize:11,
          }}
          title="Blend mode"
        >
          <span>{active?.blend || 'Normal'}</span>
          <span style={{ color:'var(--ink-mute)' }}>▾</span>
        </div>
        {blendOpen && active && (
          <BlendDropdown
            value={active.blend || 'Normal'}
            onChange={(m) => update(active.id, L => ({ ...L, blend: m }))}
            onClose={() => setBlendOpen(false)}
          />
        )}
      </div>

      <div className="row gap-4 center">
        <span className="label-cap" style={{ width:50 }}>opacity</span>
        <div style={{ flex:1 }}><Slider pct={active?.opacity ?? 100}/></div>
        <span className="small text-mute" style={{ width:32, textAlign:'right' }}>{active?.opacity ?? 100}%</span>
      </div>

      {/* Layer tree */}
      <div className="col" style={{ marginTop:4, maxHeight:160, overflow:'auto', gap:1 }}>
        {renderLayers(layers, 0, props)}
      </div>
    </div>
  );
};

const RightPanel = ({ showScript, layers, setLayers, activeLayerId, setActiveLayerId, onOpenScriptOnly, onCollapse }) => {
  const [scriptRailExpanded, setScriptRailExpanded] = React.useState(false);
  return (
    <div className="col" style={{ width: 230, borderLeft:'1.5px solid var(--ink)', background:'var(--paper)', position:'relative' }}>
      <LayerPanel layers={layers} setLayers={setLayers} activeId={activeLayerId} setActiveId={setActiveLayerId} onCollapse={onCollapse}/>

      {/* Script preview */}
      {showScript && (
        <div className="row" style={{ flex:1, minHeight:0, background:'#fffaf0' }}>
          <ScriptToolRail expanded={scriptRailExpanded} setExpanded={setScriptRailExpanded}/>
          <div className="pad-8 col gap-4" style={{ flex:1, minWidth:0 }}>
            <div className="row between center">
              <span className="h-ink" style={{ fontSize:16 }}>Beat 3</span>
              <Btn tiny title="Open script-only mode" onClick={onOpenScriptOnly}>⛶</Btn>
            </div>
            <div style={{ fontFamily:'Kalam', fontSize:11, lineHeight:1.4, color:'var(--ink-soft)' }}>
              <b>INT. VAULT</b> — Mira at the door, hand raised. The hum stops. <span className="hl">"we're not alone."</span>
            </div>
            <div className="row gap-3" style={{ marginTop:2, flexWrap:'wrap' }}>
              <span className="tag smaller">Beat 2</span>
              <span className="tag fill smaller">Beat 3 ◀</span>
              <span className="tag smaller">Beat 4</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { ScriptToolRail, RightPanel, LayerPanel, BLEND_MODES });
