// wireframes-v3-anim.jsx — Single unified animation bar (replaces 3 rows + vertical column)
//
// Design principles:
//   • One row, ~46px tall — never expands beyond that.
//   • No duplicates: ONE play button, ONE FPS, ONE frame strip.
//   • Self-explanatory icons via standard symbols + tooltips.
//   • Secondary actions (export, reverse, tween, clear) live behind one ⋯ menu — out of sight.
//   • Onion-skin: single icon button → click opens a tiny popover with off / past / next / both.
//   • Frame strip in the middle expands to fill space; everything else is fixed-width.

const UnifiedAnimBar = ({
  frames, frame, setFrame,
  playing, setPlaying,
  fps, setFps,
  onionMode, setOnionMode,
  loop, setLoop,
  totalFrames,
  leadingSlot,
}) => {
  const [onionOpen, setOnionOpen] = React.useState(false);
  const [moreOpen, setMoreOpen] = React.useState(false);
  const onionOn = onionMode !== 'off';

  const ONION_OPTIONS = [
    { id:'off',  label:'Off',  ic:'○' },
    { id:'past', label:'Past', ic:'◐' },
    { id:'next', label:'Next', ic:'◑' },
    { id:'both', label:'Both', ic:'●' },
  ];

  const MORE_ITEMS = [
    { id:'gif',     label:'Export GIF',         sk:'' },
    { id:'png',     label:'Export PNG sequence',sk:'' },
    { id:'mp4',     label:'Export MP4',         sk:'' },
    { sep:true },
    { id:'tween',   label:'Auto-tween between frames', sk:'⌥T' },
    { id:'reverse', label:'Reverse all frames', sk:'' },
    { id:'clear',   label:'Clear all frames…',  sk:'', danger:true },
  ];

  const IconBtn = ({ children, title, onClick, active, accent, sz = 24 }) => (
    <span
      title={title}
      onClick={onClick}
      style={{
        width: sz, height: sz,
        display:'flex', alignItems:'center', justifyContent:'center',
        borderRadius: 5, cursor:'pointer',
        background: accent ? 'var(--ink)' : active ? 'var(--accent-soft, #fff48a)' : 'transparent',
        color: accent ? '#fff' : 'var(--ink)',
        border: active ? '1.5px solid var(--accent)' : '1px solid transparent',
        fontSize: 13, fontFamily:'inherit',
      }}
    >{children}</span>
  );

  return (
    <div className="row center" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:7, padding:'3px 5px', gap:3, position:'relative', minWidth:0, overflow:'visible' }}>

      {/* === LEADING SLOT (undo/redo + brush chip) === */}
      {leadingSlot && (<>
        {leadingSlot}
        <div style={{ width:1, height:24, background:'var(--ink-mute)', margin:'0 2px', flexShrink:0 }}/>
      </>)}

      {/* === TRANSPORT === */}
      <IconBtn title="First frame (Home)" onClick={() => setFrame(0)}>⏮</IconBtn>
      <IconBtn title="Previous frame (←)" onClick={() => setFrame(f => Math.max(0, f-1))}>◀</IconBtn>
      <IconBtn title={playing ? 'Pause (Space)' : 'Play (Space)'} onClick={() => setPlaying(p => !p)} accent sz={28}>
        {playing ? '❙❙' : '▶'}
      </IconBtn>
      <IconBtn title="Next frame (→)" onClick={() => setFrame(f => Math.min(frames.length-1, f+1))}>▶</IconBtn>
      <IconBtn title="Last frame (End)" onClick={() => setFrame(frames.length-1)}>⏭</IconBtn>

      {/* Frame counter — read-only, replaces the duplicate "03/8" elsewhere */}
      <span style={{ fontFamily:'Kalam', fontSize:11, color:'var(--ink-soft)', minWidth:38, textAlign:'center', flexShrink:0 }}>
        {String(frame+1).padStart(2,'0')}/{frames.length}
      </span>

      <div style={{ width:1, height:20, background:'var(--ink-mute)', margin:'0 2px', flexShrink:0 }}/>

      {/* === FRAME STRIP — fixed-ish width, scrolls internally if many frames === */}
      <div className="row gap-3" style={{ flex:'1 1 100px', overflow:'auto', minWidth:60, maxWidth:200, alignItems:'center', scrollbarWidth:'thin' }}>
        {frames.map((f, i) => {
          const isCurrent = i === frame;
          const isOnion = onionOn && (
            (onionMode === 'past' && i === frame-1) ||
            (onionMode === 'next' && i === frame+1) ||
            (onionMode === 'both' && (i === frame-1 || i === frame+1))
          );
          return (
            <div
              key={i}
              onClick={() => setFrame(i)}
              className="panel-thumb"
              style={{
                width: 32, height: 24, flexShrink:0, cursor:'pointer',
                border: isCurrent ? '2px solid var(--accent)' : '1.2px solid var(--ink)',
                opacity: isOnion ? 0.55 : 1,
                position:'relative',
                background:'#fff',
              }}
              title={`Go to frame ${i+1}`}
            >
              <div style={{ position:'absolute', top:-1, left:1, fontSize:7, fontFamily:'Kalam', color:'var(--ink-soft)' }}>{i+1}</div>
              {isOnion && <div style={{ position:'absolute', bottom:0, right:1, fontSize:7, color:'var(--ink-mute)' }}>◐</div>}
            </div>
          );
        })}
      </div>
      <span
        title="Add frame after current"
        className="row center"
        style={{
          flexShrink:0, cursor:'pointer',
          width:24, height:24, borderRadius:5,
          background:'var(--accent)', color:'#fff', border:'1.2px solid var(--ink)',
          fontSize:14, fontWeight:600, lineHeight:1,
        }}
      >＋</span>

      <div style={{ width:1, height:20, background:'var(--ink-mute)', margin:'0 2px', flexShrink:0 }}/>

      {/* === FPS — single source of truth === */}
      <div className="row gap-3 center" style={{ background:'var(--paper-2)', border:'1px solid var(--ink)', borderRadius:5, padding:'1px 4px', flexShrink:0 }} title="Frames per second">
        <span onClick={() => setFps(Math.max(1, fps-1))} style={{ cursor:'pointer', fontSize:10, padding:'0 2px' }}>−</span>
        <span style={{ fontFamily:'Kalam', fontSize:10, minWidth:28, textAlign:'center' }}>{fps}fps</span>
        <span onClick={() => setFps(Math.min(60, fps+1))} style={{ cursor:'pointer', fontSize:10, padding:'0 2px' }}>+</span>
      </div>

      {/* === ONION (single icon button + popover) === */}
      <div style={{ position:'relative' }}>
        <IconBtn title={`Onion skin: ${onionMode}`} onClick={() => setOnionOpen(o => !o)} active={onionOn}>
          ◐
        </IconBtn>
        {onionOpen && (
          <div
            onMouseLeave={() => setOnionOpen(false)}
            style={{
              position:'absolute', bottom:'calc(100% + 6px)', right:0,
              background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:6,
              padding:4, display:'flex', flexDirection:'column', gap:2, minWidth:120, zIndex:50,
              boxShadow:'2px 3px 0 rgba(0,0,0,.08)',
            }}
          >
            {ONION_OPTIONS.map(o => (
              <div
                key={o.id}
                onClick={() => { setOnionMode(o.id); setOnionOpen(false); }}
                className="row between center gap-8"
                style={{
                  padding:'4px 8px', borderRadius:4, cursor:'pointer', fontSize:12, fontFamily:'Kalam',
                  background: onionMode === o.id ? 'var(--accent-soft, #fff48a)' : 'transparent',
                }}
              >
                <span>{o.ic} {o.label}</span>
                {onionMode === o.id && <span style={{ color:'var(--accent)' }}>✓</span>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* === LOOP toggle === */}
      <IconBtn title={loop ? 'Loop: on' : 'Loop: off'} onClick={() => setLoop(l => !l)} active={loop}>↻</IconBtn>

      {/* === MORE menu (export + advanced) === */}
      <div style={{ position:'relative' }}>
        <IconBtn title="More…" onClick={() => setMoreOpen(o => !o)} active={moreOpen}>⋯</IconBtn>
        {moreOpen && (
          <div
            onMouseLeave={() => setMoreOpen(false)}
            style={{
              position:'absolute', bottom:'calc(100% + 6px)', right:0,
              background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:6,
              padding:4, display:'flex', flexDirection:'column', gap:1, minWidth:200, zIndex:50,
              boxShadow:'2px 3px 0 rgba(0,0,0,.08)',
            }}
          >
            {MORE_ITEMS.map((it, i) => it.sep ? (
              <div key={i} style={{ height:1, background:'rgba(0,0,0,.08)', margin:'2px 4px' }}/>
            ) : (
              <div
                key={it.id}
                onClick={() => setMoreOpen(false)}
                className="row between center gap-12"
                style={{
                  padding:'5px 10px', borderRadius:4, cursor:'pointer', fontSize:12, fontFamily:'Kalam',
                  color: it.danger ? '#a44' : 'var(--ink)',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--paper-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <span>{it.label}</span>
                {it.sk && <span className="text-mute" style={{ fontSize:10 }}>{it.sk}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { UnifiedAnimBar });
