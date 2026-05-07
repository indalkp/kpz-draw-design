// wireframes-v3-rightpanel.jsx — Layers + script panel w/ collapsible script-tool rail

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

const RightPanel = ({ showScript, layers, activeLayerId, onSelectLayer, onToggleVisible }) => {
  const [scriptRailExpanded, setScriptRailExpanded] = React.useState(false);
  return (
    <div className="col" style={{ width: 220, borderLeft:'1.5px solid var(--ink)', background:'var(--paper)' }}>
      {/* Layers */}
      <div className="pad-8 col gap-4" style={{ borderBottom:'1.5px solid var(--ink)' }}>
        <div className="row between center">
          <span className="h-ink" style={{ fontSize:18 }}>Layers</span>
          <div className="row gap-3"><Btn tiny>+</Btn><Btn tiny>⎘</Btn><Btn tiny>⌫</Btn></div>
        </div>
        {layers.map(L => (
          <div
            key={L.id}
            onClick={() => onSelectLayer(L.id)}
            className={`layer-row ${activeLayerId === L.id ? 'active' : ''}`}
            style={{ cursor:'pointer' }}
          >
            <span onClick={(e) => { e.stopPropagation(); onToggleVisible(L.id); }} style={{ width:14, textAlign:'center', cursor:'pointer' }}>{L.visible ? '👁' : '◌'}</span>
            <span className="grow nowrap" style={{ overflow:'hidden', textOverflow:'ellipsis' }}>{L.name}</span>
            <span className="small text-mute">{L.opacity}%</span>
          </div>
        ))}
        <div className="row gap-4 center" style={{ paddingTop:4 }}>
          <span className="label-cap">opacity</span>
          <div style={{ flex:1 }}><Slider pct={100}/></div>
        </div>
      </div>

      {/* Script preview */}
      {showScript && (
        <div className="row" style={{ flex:1, minHeight:0, background:'#fffaf0' }}>
          <ScriptToolRail expanded={scriptRailExpanded} setExpanded={setScriptRailExpanded}/>
          <div className="pad-8 col gap-4" style={{ flex:1, minWidth:0 }}>
            <div className="row between center">
              <span className="h-ink" style={{ fontSize:16 }}>Beat 3</span>
              <Btn tiny title="Open script-only mode">⛶</Btn>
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

Object.assign(window, { ScriptToolRail, RightPanel });
