// wireframes-shared.jsx — shared sketchy primitives + reusable mocks

const Btn = ({ children, kind, tiny, ...p }) => (
  <span className={`skbtn ${kind || ''} ${tiny ? 'tiny' : ''}`} {...p}>{children}</span>
);

const Tool = ({ icon, active, accent }) => (
  <div className={`toolbox ${active ? 'active' : ''} ${accent ? 'accent' : ''}`}>{icon}</div>
);

const Slider = ({ pct = 50 }) => (
  <div className="slider"><div className="knob" style={{ left: `calc(${pct}% - 7px)` }} /></div>
);

const Sw = ({ c }) => <div className="swatch" style={{ background: c }} />;

const Pin = ({ x, y, w, rot, children, dark }) => (
  <div className="pin" style={{ left: x, top: y, maxWidth: w || 170, transform: `rotate(${rot || -1}deg)`, background: dark ? '#1f1d1b' : undefined, color: dark ? '#fef4a8' : undefined }}>
    {children}
  </div>
);

// hand-drawn arrow connecting two points
const Arrow = ({ x1, y1, x2, y2, color = '#ff7a45', curve = 30 }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - curve;
  return (
    <svg style={{ position:'absolute', left:0, top:0, width:'100%', height:'100%', pointerEvents:'none', overflow:'visible', zIndex:4 }}>
      <defs>
        <marker id={`ah-${color.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={color} />
        </marker>
      </defs>
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" markerEnd={`url(#ah-${color.slice(1)})`} strokeDasharray="0" />
    </svg>
  );
};

const HandUnderline = ({ children, color }) => (
  <span className="underline-sketch" style={color ? { '--accent': color } : null}>{children}</span>
);

const TOOL_ICONS = {
  brush: '🖌',
  eraser: '✐',
  picker: '◉',
  hand: '✋',
  zoomIn: '+',
  zoomOut: '−',
  trash: '🗑',
  layers: '☰',
  text: 'T',
  shape: '▢',
  fill: '◐',
  symmetry: '⫲',
  ruler: '📐',
  lasso: '◌',
};

// ----------- Tiny re-usable canvas mock -----------
const CanvasMock = ({ children, label, panels, activePanel = 1, hideHint }) => (
  <div className="canvas-paper" style={{ flex: 1, position: 'relative', minHeight: 0 }}>
    {!hideHint && <div style={{ position:'absolute', top:8, left:10, fontFamily:'Caveat', fontSize:18, color:'var(--ink-soft)' }}>{label || 'canvas — drawing area'}</div>}
    {children}
    {panels && (
      <div style={{ position:'absolute', bottom:6, left:'50%', transform:'translateX(-50%)', display:'flex', gap:4, alignItems:'center' }}>
        {Array.from({ length: panels }).map((_, i) => (
          <div key={i} className={`panel-thumb ${i + 1 === activePanel ? 'active' : ''}`} style={{ width: 36 }} />
        ))}
        <span className="skbtn tiny" style={{ marginLeft:4 }}>+</span>
      </div>
    )}
  </div>
);

// ------------ Variation header ------------
const VHead = ({ num, name, tagline, tags }) => (
  <div className="row gap-12" style={{ alignItems:'flex-start', marginBottom: 10 }}>
    <div className="var-num">{num}</div>
    <div className="col" style={{ paddingTop: 10 }}>
      <div className="h-ink" style={{ fontSize: 28, lineHeight: 1, fontWeight: 700 }}>{name}</div>
      <div style={{ fontFamily:'Kalam', fontSize: 14, color:'var(--ink-soft)', marginTop:4, maxWidth: 720 }}>{tagline}</div>
      {tags && (
        <div className="row gap-6" style={{ marginTop: 8, flexWrap:'wrap' }}>
          {tags.map((t, i) => <span key={i} className={`tag ${t.kind || ''}`}>{t.label}</span>)}
        </div>
      )}
    </div>
  </div>
);

// ------------ Mini legend ------------
const Legend = () => (
  <div className="legend" style={{ background:'var(--paper)', padding:'10px 14px', border:'1.5px solid var(--ink)', borderRadius:'8px 6px 9px 5px / 5px 9px 6px 8px' }}>
    <span className="lg-item"><span className="dot">!</span> Pain point we're fixing</span>
    <span className="lg-item"><span className="hl">highlight</span> = hot path / frequent action</span>
    <span className="lg-item"><span className="strike">strike</span> = removed or de-emphasized</span>
    <span className="lg-item"><span className="tag acc">NEW</span> new affordance</span>
  </div>
);

Object.assign(window, { Btn, Tool, Slider, Sw, Pin, Arrow, HandUnderline, TOOL_ICONS, CanvasMock, VHead, Legend });
