// wireframes-v3-anim.jsx — Animation/onion-skin column (Procreate-inspired)

const AnimColumn = ({ onionOn, setOnionOn, playing, setPlaying, frame, setFrame, totalFrames, onAddFrame, onDupFrame, onDelFrame }) => {
  const SECTIONS = [
    {
      label:'onion',
      items:[
        { id:'onion',     ic:'◐', label:'Onion skin', toggle:true, value:onionOn, onClick:() => setOnionOn(o => !o) },
        { id:'before',    ic:'◀', label:'Before frames' },
        { id:'after',     ic:'▶', label:'After frames' },
      ]
    },
    {
      label:'frames',
      items:[
        { id:'add',     ic:'＋', label:'Add frame',  onClick:onAddFrame },
        { id:'dup',     ic:'⎘',  label:'Duplicate',  onClick:onDupFrame },
        { id:'del',     ic:'⌫',  label:'Delete',     onClick:onDelFrame },
      ]
    },
    {
      label:'play',
      items:[
        { id:'play',  ic: playing ? '❙❙' : '▶', label: playing ? 'Pause' : 'Play', accent:true, onClick:() => setPlaying(p => !p) },
        { id:'loop',  ic:'↻', label:'Loop' },
        { id:'tween', ic:'⤳', label:'Tween' },
      ]
    },
  ];

  return (
    <div className="col" style={{ width: 38, background:'var(--paper)', borderLeft:'1.5px solid var(--ink)', borderRight:'1.5px solid var(--ink)', alignItems:'center' }}>
      <div className="label-cap" style={{ writingMode:'vertical-rl', transform:'rotate(180deg)', padding:'8px 0 4px', fontSize:9 }}>animation</div>
      {SECTIONS.map((sec, si) => (
        <React.Fragment key={sec.label}>
          {si > 0 && <div style={{ height:1, background:'rgba(0,0,0,.12)', alignSelf:'stretch', margin:'4px 6px' }}/>}
          <div className="col" style={{ gap:3, padding:'4px 0', alignItems:'center' }}>
            {sec.items.map(it => (
              <div
                key={it.id}
                onClick={it.onClick}
                title={it.label}
                style={{
                  width:26, height:26, display:'flex', alignItems:'center', justifyContent:'center',
                  borderRadius:5,
                  background: it.toggle && it.value ? 'var(--accent)' : (it.accent ? 'var(--ink)' : 'transparent'),
                  color: (it.toggle && it.value) || it.accent ? '#fff' : 'var(--ink-soft)',
                  fontSize: 13, cursor:'pointer',
                  border: it.toggle && it.value ? '1px solid var(--ink)' : 'none',
                }}
              >{it.ic}</div>
            ))}
          </div>
        </React.Fragment>
      ))}
      <div className="grow"/>
      {/* Frame counter */}
      <div className="col center" style={{ padding:'6px 0', borderTop:'1px solid rgba(0,0,0,.1)', alignSelf:'stretch', fontFamily:'Kalam', fontSize:10, color:'var(--ink-soft)', gap:2 }}>
        <span>{String(frame).padStart(2,'0')}</span>
        <span style={{ opacity:.5 }}>/ {totalFrames}</span>
      </div>
    </div>
  );
};

// Frame timeline strip — sits below the canvas
const FrameTimeline = ({ frames, frame, setFrame, onionOn, fps, setFps, onAddFrame }) => (
  <div className="row center gap-6" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:7, padding:'4px 8px' }}>
    <span className="small text-mute" style={{ fontFamily:'Kalam' }}>frames</span>
    <div className="row gap-3" style={{ flex:1, overflow:'auto' }}>
      {frames.map((f, i) => {
        const isCurrent = i === frame;
        const isOnion = onionOn && (i === frame - 1 || i === frame + 1);
        return (
          <div
            key={i}
            onClick={() => setFrame(i)}
            className="panel-thumb"
            style={{
              width: 52, flexShrink:0, cursor:'pointer',
              border: isCurrent ? '2px solid var(--accent)' : '1.2px solid var(--ink)',
              opacity: isOnion ? 0.5 : 1,
              position:'relative',
            }}
            title={`Frame ${i+1}`}
          >
            <div style={{ position:'absolute', top:1, left:3, fontSize:9, fontFamily:'Kalam', color:'var(--ink-soft)' }}>{i+1}</div>
            {isOnion && <div style={{ position:'absolute', bottom:1, right:3, fontSize:9, color:'var(--ink-mute)' }}>◐</div>}
          </div>
        );
      })}
      <span className="skbtn tiny" onClick={onAddFrame} style={{ alignSelf:'center', cursor:'pointer' }} title="Add frame">+</span>
    </div>
    <div style={{ width:1, height:18, background:'var(--ink-mute)' }}/>
    <span className="small text-mute" style={{ fontFamily:'Kalam' }}>fps</span>
    <div className="row gap-3 center" style={{ background:'var(--paper-2)', border:'1px solid var(--ink)', borderRadius:5, padding:'1px 4px' }}>
      <span onClick={() => setFps(Math.max(1, fps-1))} style={{ cursor:'pointer', fontSize:10 }}>−</span>
      <span style={{ fontFamily:'Kalam', fontSize:11, minWidth:14, textAlign:'center' }}>{fps}</span>
      <span onClick={() => setFps(Math.min(60, fps+1))} style={{ cursor:'pointer', fontSize:10 }}>+</span>
    </div>
  </div>
);

Object.assign(window, { AnimColumn, FrameTimeline });
