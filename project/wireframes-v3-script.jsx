// wireframes-v3-script.jsx — shared ScriptView used by V3a (script-mode) and V3c (script-only)

const SCRIPT_BEATS = [
  { beat:1, panel:1, head:'EXT. ROOFTOP — NIGHT', body:'Wide. Rain. Mira lands silent on the gravel.' },
  { beat:2, panel:2, head:null, body:'She crosses to the vent. Pulls a tool.' },
  { beat:3, panel:3, head:'INT. VAULT — NIGHT', body:'Mira presses her ear to the door. Beat. The hum stops.\nMIRA (whispered) "...we\'re not alone."', current:true },
  { beat:4, panel:4, head:null, body:'Reverse. The figure in the dark.' },
  { beat:5, panel:5, head:null, body:'She freezes. Hand to her side.' },
];

// Tiny panel thumbnail used to link a beat back to its panel
const BeatPanelLink = ({ panel, current }) => (
  <div
    title={`Jump to panel ${panel}`}
    className="panel-thumb"
    style={{
      width: 38, height: 28, flexShrink: 0,
      border: current ? '2px solid var(--accent)' : '1.2px solid var(--ink)',
      cursor: 'pointer', position: 'relative',
      background: '#fdfcf9',
    }}
  >
    <div style={{ position:'absolute', top:1, left:3, fontSize:9, fontFamily:'Kalam', color:'var(--ink-soft)' }}>{panel}</div>
  </div>
);

// `compact` = used inside the right-panel preview (V3a "both" mode); only renders the Beat 3 detail.
// Otherwise renders the full beat list — used by V3a "script" mode and V3c.
const ScriptView = ({ heading = 'Script — The Heist · ep 02', size = 'md' }) => {
  const fontSize = size === 'lg' ? 14 : 13.5;
  const padX     = size === 'lg' ? 32 : 24;
  const padY     = size === 'lg' ? 18 : 14;
  return (
    <div className="col grow" style={{ background:'#fffaf0', minWidth:0, padding:`${padY}px ${padX}px`, overflow:'auto', fontFamily:'Kalam', fontSize, lineHeight:1.55 }}>
      <div className="row between center" style={{ marginBottom:14 }}>
        <span className="h-ink" style={{ fontSize: size==='lg' ? 28 : 26 }}>{heading}</span>
        <div className="row gap-4"><Btn tiny>A−</Btn><Btn tiny>A+</Btn><Btn tiny>⛶</Btn></div>
      </div>
      {SCRIPT_BEATS.map(b => (
        <div
          key={b.beat}
          className="col gap-4"
          style={{
            padding:'10px 12px',
            borderRadius:6,
            background: b.current ? '#fff48a' : 'transparent',
            borderLeft: b.current ? '3px solid var(--accent)' : '3px solid transparent',
            marginBottom:6,
          }}
        >
          <div className="row gap-6 center">
            <span className={`tag ${b.current ? 'acc' : ''}`}>Beat {b.beat}</span>
            <BeatPanelLink panel={b.panel} current={b.current}/>
            <span className="text-mute small">→ Panel {b.panel}</span>
            {b.current && <span className="tag fill smaller">◀ now</span>}
          </div>
          {b.head && <b>{b.head}</b>}
          <div style={{ whiteSpace:'pre-line' }}>{b.body}</div>
        </div>
      ))}
    </div>
  );
};

Object.assign(window, { ScriptView, SCRIPT_BEATS, BeatPanelLink });
