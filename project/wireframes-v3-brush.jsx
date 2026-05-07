// wireframes-v3-brush.jsx — Brush popover anchored to chip with caret/tail

const BrushPopover = ({ open, onClose, anchorRef, color, setColor, size, setSize }) => {
  const [tab, setTab] = React.useState('Brush');
  const [pos, setPos] = React.useState({ top: 0, left: 0 });

  React.useEffect(() => {
    if (!open || !anchorRef?.current) return;
    const el = anchorRef.current;
    const root = el.closest('[data-v3-root]');
    if (!root) return;
    const rb = root.getBoundingClientRect();
    const ab = el.getBoundingClientRect();
    setPos({
      top:  ab.top - rb.top + ab.height + 10,
      left: ab.left - rb.left,
    });
  }, [open, anchorRef]);

  if (!open) return null;
  const TABS = ['Brush','Pressure','Presets'];
  const SWATCHES = ['#1a1a1a','#ff7a45','#e55353','#f5a623','#7ed321','#4a90e2','#9013fe','#ffffff'];

  return (
    <div
      style={{
        position:'absolute',
        top: pos.top, left: pos.left,
        width:280, background:'var(--paper)',
        border:'1.5px solid var(--ink)', borderRadius:10,
        boxShadow:'2px 4px 0 rgba(0,0,0,.15)',
        zIndex:50, overflow:'visible',
      }}
    >
      {/* Caret pointing back at the anchor chip */}
      <svg style={{ position:'absolute', top:-9, left:18, width:18, height:10, overflow:'visible' }} viewBox="0 0 18 10">
        <polygon points="9,0 18,10 0,10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round"/>
        {/* Mask the bottom edge so the popover border doesn't show through */}
        <line x1="0" y1="10" x2="18" y2="10" stroke="var(--paper)" strokeWidth="2"/>
      </svg>

      <div className="row between center" style={{ padding:'8px 12px', borderBottom:'1px solid rgba(0,0,0,0.15)', background:'var(--paper-2)', borderRadius:'9px 9px 0 0' }}>
        <span className="row center gap-6"><span style={{ fontSize:16 }}>🖌</span><b style={{ fontFamily:'Kalam', fontSize:14 }}>Brush settings</b></span>
        <span onClick={onClose} style={{ cursor:'pointer', fontFamily:'Kalam', fontSize:14, color:'var(--ink-soft)', padding:'0 4px' }}>✕</span>
      </div>
      <div className="row" style={{ borderBottom:'1px solid rgba(0,0,0,0.12)', background:'var(--paper)' }}>
        {TABS.map(t => (
          <span
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex:1, textAlign:'center', padding:'7px 0', fontFamily:'Kalam', fontSize:12,
              cursor:'pointer',
              color: tab===t ? 'var(--ink)' : 'var(--ink-mute)',
              borderBottom: tab===t ? '2px solid var(--accent)' : '2px solid transparent',
              fontWeight: tab===t ? 600 : 400,
            }}
          >{t}</span>
        ))}
      </div>

      {tab==='Brush' && (
        <div className="col" style={{ padding:'12px 14px', gap:12 }}>
          {/* Live preview stroke — rendered with current color/size */}
          <div style={{ height:38, background:'var(--paper-2)', borderRadius:6, position:'relative', overflow:'hidden' }}>
            <svg viewBox="0 0 240 38" style={{ width:'100%', height:'100%' }} preserveAspectRatio="none">
              <path d="M10 26 Q 60 6 120 20 T 230 14" fill="none" stroke={color} strokeWidth={Math.max(1, size/4)} strokeLinecap="round" />
            </svg>
          </div>
          <div className="col gap-4">
            <span className="label-cap">color</span>
            <div className="row gap-4 center" style={{ flexWrap:'wrap' }}>
              {SWATCHES.map(c => (
                <span key={c} onClick={() => setColor(c)} style={{ cursor:'pointer', outline: color===c ? '2px solid var(--accent)' : 'none', outlineOffset:1, borderRadius:'50%' }}><Sw c={c}/></span>
              ))}
              <span className="skbtn tiny">+</span>
            </div>
          </div>
          <div className="col gap-5">
            <div className="row between center"><span className="label-cap">size</span><span className="small">{size} px</span></div>
            <Slider pct={Math.min(100, size * 2)}/>
            <div className="row between center" style={{ marginTop:2 }}><span className="label-cap">opacity</span><span className="small">100%</span></div>
            <Slider pct={100}/>
            <div className="row between center" style={{ marginTop:2 }}><span className="label-cap">hardness</span><span className="small">80%</span></div>
            <Slider pct={80}/>
            <div className="row between center" style={{ marginTop:2 }}><span className="label-cap">smoothing</span><span className="small">40%</span></div>
            <Slider pct={40}/>
          </div>
        </div>
      )}
      {tab==='Pressure' && (
        <div className="col" style={{ padding:'12px 14px', gap:12 }}>
          <div className="col gap-5">
            <div className="row between"><span className="label-cap">pressure → size</span><span className="small">100%</span></div><Slider pct={100}/>
            <div className="row between" style={{ marginTop:2 }}><span className="label-cap">pressure → opacity</span><span className="small">0%</span></div><Slider pct={0}/>
            <div className="row between" style={{ marginTop:2 }}><span className="label-cap">tilt → angle</span><span className="small">off</span></div><Slider pct={0}/>
          </div>
          <div className="col gap-4" style={{ paddingTop:6 }}>
            <span className="label-cap">response curve</span>
            <div style={{ height:64, background:'var(--paper-2)', borderRadius:5, position:'relative' }}>
              <svg viewBox="0 0 100 64" style={{ width:'100%', height:'100%' }} preserveAspectRatio="none">
                <line x1="0" y1="60" x2="100" y2="60" stroke="var(--ink-mute)" strokeWidth=".5"/>
                <line x1="0" y1="0" x2="0" y2="64" stroke="var(--ink-mute)" strokeWidth=".5"/>
                <path d="M2 58 Q 40 48 60 24 T 98 4" fill="none" stroke="var(--accent)" strokeWidth="2"/>
                <circle cx="40" cy="42" r="3" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1"/>
                <circle cx="70" cy="18" r="3" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1"/>
              </svg>
            </div>
          </div>
        </div>
      )}
      {tab==='Presets' && (
        <div className="grid" style={{ padding:'12px 14px', gridTemplateColumns:'1fr 1fr', gap:8 }}>
          {['Pencil','Ink pen','Marker','Soft brush','Charcoal','Airbrush'].map((p,i) => (
            <div key={p} className="row center gap-6" style={{ padding:'10px', border:'1px solid rgba(0,0,0,0.15)', borderRadius:6, background: i===0 ? 'var(--accent-soft)' : 'var(--paper-2)', cursor:'pointer' }}>
              <span style={{ fontSize:14 }}>🖌</span>
              <span className="grow" style={{ fontFamily:'Kalam', fontSize:12 }}>{p}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Object.assign(window, { BrushPopover });
