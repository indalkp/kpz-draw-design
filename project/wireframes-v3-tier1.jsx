// wireframes-v3-tier1.jsx — Tier 1 features missing from initial wireframes:
// (1) Strip mode (vertical comic-strip)
// (2) Voice-over caption strip under canvas
// (3) Reference Library modal (cross-project refs)
// Animatic toolbar enhancements live in wireframes-v3-anim.jsx (extended in this file via SuperAnimColumn).

// ============================================================================
// STRIP MODE — vertical scrolling list of panels, each with caption + audio
// ============================================================================
const StripView = ({ frame, setFrame, totalFrames }) => {
  const PANELS = Array.from({ length: totalFrames }).map((_, i) => ({
    id: i,
    caption: [
      'Wide. Rain. Mira lands on the gravel.',
      'She crosses to the vent. Pulls a tool.',
      'Mira at the door. Hand raised. The hum stops.',
      'Reverse. The figure in the dark.',
      'She freezes. Hand to her side.',
      'Close on her eyes. Wide.',
      '— silence —',
      'CUT TO:',
    ][i] || '',
    duration: [2.4, 1.8, 3.2, 2.1, 2.6, 1.4, 1.2, 0.8][i] || 1.5,
    hasAudio: i < 5,
  }));

  return (
    <div className="col grow" style={{ background:'var(--paper-2)', padding:'14px 18px', overflow:'auto', minWidth:0, gap:14 }}>
      <div className="row between center">
        <div className="col">
          <span className="h-ink" style={{ fontSize:24 }}>Strip view — read like a comic</span>
          <span className="text-mute small" style={{ fontFamily:'Kalam' }}>Scroll vertically · click any panel to edit</span>
        </div>
        <div className="row gap-3 center">
          <span className="tag">{totalFrames} panels</span>
          <span className="tag">~{PANELS.reduce((s,p) => s+p.duration, 0).toFixed(1)}s total</span>
          <Btn tiny>＋ Add panel</Btn>
        </div>
      </div>

      {PANELS.map((p, i) => (
        <div
          key={p.id}
          onClick={() => setFrame(i)}
          className="row gap-10"
          style={{
            background:'var(--paper)', border: i===frame ? '2.5px solid var(--accent)' : '1.5px solid var(--ink)',
            borderRadius:'8px 5px 9px 6px / 6px 9px 5px 8px',
            padding:10, cursor:'pointer', position:'relative',
          }}
        >
          {/* Number gutter */}
          <div className="col center" style={{ width:28, gap:4 }}>
            <span className="h-ink" style={{ fontSize:20, color: i===frame ? 'var(--accent)' : 'var(--ink-mute)' }}>{i+1}</span>
            <span className="small text-mute" style={{ fontFamily:'Kalam' }}>{p.duration}s</span>
          </div>

          {/* Panel art */}
          <div className="canvas-paper" style={{ width:280, height:158, flexShrink:0, borderRadius:6 }}>
            <div style={{ position:'absolute', top:6, left:8, fontFamily:'Caveat', fontSize:14, color:'var(--ink-soft)' }}>panel {i+1}</div>
          </div>

          {/* Caption + voice-over */}
          <div className="col grow gap-4" style={{ minWidth:0 }}>
            <span className="label-cap">caption</span>
            <div className="sk-dash pad-8" style={{ borderStyle:'dashed', fontFamily:'Kalam', fontSize:13, lineHeight:1.4, minHeight:36 }}>
              {p.caption || <span className="text-mute">add caption…</span>}
            </div>
            <div className="row gap-6 center" style={{ marginTop:2 }}>
              <span className="label-cap">v/o</span>
              {p.hasAudio ? (
                <>
                  <span className="row center gap-3" style={{ background:'#e8f4e6', border:'1px solid var(--ink)', borderRadius:12, padding:'1px 8px', fontFamily:'Kalam', fontSize:11 }}>
                    <span style={{ color:'#6fb56a' }}>♪</span>
                    <span>{p.duration.toFixed(1)}s</span>
                  </span>
                  <Btn tiny>▶</Btn>
                  <Btn tiny>↶ re-record</Btn>
                  <span className="text-mute small" style={{ fontFamily:'Kalam' }}>· duration auto-set from clip</span>
                </>
              ) : (
                <>
                  <Btn tiny>● record</Btn>
                  <Btn tiny>📁 upload</Btn>
                  <span className="text-mute small" style={{ fontFamily:'Kalam' }}>· no audio yet</span>
                </>
              )}
            </div>
          </div>

          {/* Right gutter — quick actions */}
          <div className="col gap-3" style={{ width:30, alignItems:'flex-end' }}>
            <Btn tiny title="Open in canvas">↗</Btn>
            <Btn tiny title="Duplicate">⎘</Btn>
            <Btn tiny title="Delete">⌫</Btn>
            <span className="grow"/>
            <span className="tag smaller">{i===0 ? 'Beat 1' : i===1 ? 'Beat 2' : i===2 ? 'Beat 3' : i===3 ? 'Beat 4' : 'Beat 5'}</span>
          </div>
        </div>
      ))}

      {/* Add new panel target */}
      <div className="sk-dash row center gap-6" style={{ padding:14, cursor:'pointer' }}>
        <span style={{ fontSize:18, color:'var(--ink-mute)' }}>+</span>
        <span style={{ fontFamily:'Caveat', fontSize:18, color:'var(--ink-mute)' }}>Add panel</span>
      </div>
    </div>
  );
};

// ============================================================================
// VOICE-OVER row — sits below the canvas in normal (non-strip) mode
// ONE single line: caption | mic | upload | duration | mic-status
// Inspired by the original kpz-draw caption pill shape.
// ============================================================================
const VoiceOverRow = ({ frame, totalFrames, fps }) => {
  const HAS_AUDIO = frame % 2 === 0;
  const [recording, setRecording] = React.useState(false);
  const duration = HAS_AUDIO ? (1.4 + frame * 0.3).toFixed(1) : null;

  return (
    <div
      className="row center gap-8"
      style={{
        background:'var(--paper-2)', border:'1.5px solid var(--ink)',
        borderRadius:7, padding:'4px 8px 4px 12px',
        height:38, flexWrap:'nowrap',
      }}
    >
      {/* Panel number badge */}
      <span
        title={`Panel ${frame+1} of ${totalFrames}`}
        className="label-cap"
        style={{ flexShrink:0, fontSize:10, opacity:.7, marginRight:2 }}
      >caption</span>

      {/* Caption text — fills remaining width, ellipsis if too long */}
      <span
        style={{
          flex:1, minWidth:0,
          fontFamily:'Kalam', fontSize:13, color:'var(--ink)',
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
          padding:'2px 0',
        }}
      >“Mira at the door. Hand raised. The hum stops.”</span>

      {/* Record button — icon only, pulsing red dot when recording */}
      <span
        onClick={() => setRecording(r => !r)}
        title={recording ? 'Stop recording' : HAS_AUDIO ? 'Re-record voice-over' : 'Record voice-over'}
        className="row center"
        style={{
          flexShrink:0, cursor:'pointer',
          width:30, height:26, borderRadius:5,
          background: recording ? '#d75555' : 'var(--paper)',
          border:'1px solid var(--ink)',
          color: recording ? '#fff' : 'var(--ink)',
          position:'relative',
        }}
      >
        <span style={{ fontSize:13 }}>🎙</span>
        {(recording || HAS_AUDIO) && (
          <span
            style={{
              position:'absolute', top:3, right:4,
              width:6, height:6, borderRadius:'50%',
              background: recording ? '#fff' : '#d75555',
              animation: recording ? 'recPulse 1s infinite' : undefined,
            }}
          />
        )}
      </span>

      {/* Upload button — icon only */}
      <span
        title="Upload audio file"
        className="row center"
        style={{
          flexShrink:0, cursor:'pointer',
          width:30, height:26, borderRadius:5,
          background:'var(--paper)', border:'1px solid var(--ink)',
        }}
      >
        <span style={{ fontSize:13 }}>📁</span>
      </span>

      {/* Play preview — only if audio exists */}
      {HAS_AUDIO && (
        <span
          title="Preview voice-over"
          className="row center"
          style={{
            flexShrink:0, cursor:'pointer',
            width:30, height:26, borderRadius:5,
            background:'var(--paper)', border:'1px solid var(--ink)',
          }}
        >
          <span style={{ fontSize:11 }}>▶</span>
        </span>
      )}

      {/* Duration — compact pill with steppers */}
      <span
        className="row center gap-2"
        title="Voice-over duration · click ± to override"
        style={{
          flexShrink:0,
          background:'var(--paper)', border:'1px solid var(--ink)',
          borderRadius:5, padding:'1px 4px', height:26,
        }}
      >
        <span style={{ cursor:'pointer', fontSize:10, padding:'0 2px', color:'var(--ink-mute)' }}>−</span>
        <span style={{ fontFamily:'Kalam', fontSize:12, minWidth:32, textAlign:'center' }}>
          {duration ? `${duration}s` : '—'}
        </span>
        <span style={{ cursor:'pointer', fontSize:10, padding:'0 2px', color:'var(--ink-mute)' }}>+</span>
      </span>
    </div>
  );
};

// ============================================================================
// REFERENCE LIBRARY modal — browse refs from past projects
// ============================================================================
const RefLibrary = ({ open, onClose }) => {
  const [project, setProject] = React.useState('this');
  const [filter, setFilter]   = React.useState('all');

  const PROJECTS = [
    { id:'this',     label:'This project — The Heist ep 02', count:23, recent:true },
    { id:'heist01',  label:'The Heist · ep 01',              count:18 },
    { id:'garden',   label:'Garden',                          count:11 },
    { id:'untitled', label:'Untitled 3',                      count:4 },
    { id:'shared',   label:'⊕ Team library',                  count:47 },
  ];

  const FILTERS = [
    { id:'all',   label:'All',       n:23 },
    { id:'cast',  label:'Cast',      n:8 },
    { id:'loc',   label:'Locations', n:5 },
    { id:'props', label:'Props',     n:6 },
    { id:'mood',  label:'Mood',      n:4 },
  ];

  // Generate a believable grid of ref tiles
  const TILES = Array.from({ length: 18 }).map((_, i) => ({
    id:i,
    name: ['Mira front','Mira 3/4','Park stand','Park run','Reza neutral','Vault hall','Rooftop','Subway','Brass ring','Vent tool','Earpiece','Vault key','Mood — vault','Mood — rooftop','Mira side','Mira action','Mira back','Park aim'][i],
    color: ['#e0d8d0','#e0d8d0','#d8dde0','#d8dde0','#e6dcd0','#cfd8d8','#444a55','#5a4844','#e0e6f0','#e0e6f0','#e0e6f0','#e0e6f0','#f0e0e9','#f0e0e9','#e0d8d0','#e0d8d0','#e0d8d0','#d8dde0'][i],
    kind: i<5 ? 'cs' : i<8 ? 'loc' : i<12 ? 'prop' : i<14 ? 'mood' : 'cs',
    fromOther: project !== 'this' && i < 14,
  }));

  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position:'absolute', inset:0, background:'rgba(0,0,0,0.55)',
        zIndex:300, display:'flex', alignItems:'center', justifyContent:'center', padding:30,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="sk col"
        style={{
          width:'min(960px, 96%)', height:'min(620px, 92%)',
          background:'var(--paper)', borderColor:'var(--ink)', borderWidth:2,
          padding:0, overflow:'hidden',
        }}
      >
        {/* Header */}
        <div className="row between center pad-12" style={{ borderBottom:'1.5px solid var(--ink)', background:'var(--paper-2)' }}>
          <div className="row gap-8 center">
            <span style={{ fontSize:18 }}>📚</span>
            <span className="h-ink" style={{ fontSize:24 }}>Reference Library</span>
            <span className="text-mute small" style={{ fontFamily:'Kalam' }}>Browse refs from any project · drop into this storyboard</span>
          </div>
          <div className="row gap-4 center">
            <Btn tiny>+ Upload</Btn>
            <Btn tiny>+ Folder</Btn>
            <Btn tiny onClick={onClose}>✕</Btn>
          </div>
        </div>

        {/* Body — sidebar + grid */}
        <div className="row grow" style={{ minHeight:0 }}>
          {/* Project sidebar */}
          <div className="col" style={{ width:220, borderRight:'1.5px solid var(--ink)', background:'var(--paper-2)', overflow:'auto' }}>
            <div className="label-cap pad-10">Projects</div>
            {PROJECTS.map(p => (
              <div
                key={p.id}
                onClick={() => setProject(p.id)}
                className="row between center"
                style={{
                  padding:'7px 12px', cursor:'pointer',
                  background: project===p.id ? 'var(--paper)' : 'transparent',
                  borderLeft: project===p.id ? '3px solid var(--accent)' : '3px solid transparent',
                  fontFamily:'Kalam', fontSize:12.5,
                }}
              >
                <span className="row gap-4 center" style={{ minWidth:0 }}>
                  <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.label}</span>
                  {p.recent && <span className="tag smaller acc">now</span>}
                </span>
                <span className="text-mute small" style={{ marginLeft:4 }}>{p.count}</span>
              </div>
            ))}
            <div className="grow"/>
            <div className="pad-10">
              <Btn tiny>+ Connect cloud</Btn>
            </div>
          </div>

          {/* Right pane */}
          <div className="col grow" style={{ minWidth:0 }}>
            {/* Filter bar */}
            <div className="row gap-6 center pad-10" style={{ borderBottom:'1px dashed var(--ink-soft)', flexWrap:'wrap' }}>
              {FILTERS.map(f => (
                <span
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`tag ${filter===f.id ? 'fill' : ''}`}
                  style={{ cursor:'pointer', padding:'2px 9px' }}
                >{f.label} <span style={{ opacity:.6, marginLeft:2 }}>{f.n}</span></span>
              ))}
              <div className="grow"/>
              <div className="sk-dash row center gap-4" style={{ padding:'2px 8px', borderStyle:'dashed', minWidth:160 }}>
                <span style={{ fontSize:11, color:'var(--ink-mute)' }}>🔍</span>
                <span className="small text-mute" style={{ fontFamily:'Kalam' }}>search by name / tag…</span>
              </div>
              <div className="row gap-3 center">
                <span className="tag smaller fill">grid</span>
                <span className="tag smaller">list</span>
              </div>
            </div>

            {/* Grid */}
            <div className="grow pad-10" style={{ overflow:'auto' }}>
              <div className="grid gap-8" style={{ gridTemplateColumns:'repeat(auto-fill, minmax(140px, 1fr))' }}>
                {TILES.map(t => (
                  <div key={t.id} className="sk col" style={{ padding:5, gap:4, background:'var(--paper)', cursor:'pointer' }}>
                    <div className={`ref-tile ${t.kind}`} style={{ height:120, background:t.color, position:'relative' }}>
                      {t.fromOther && <div style={{ position:'absolute', top:4, left:4, padding:'1px 5px', background:'var(--paper)', border:'1px solid var(--ink)', borderRadius:4, fontFamily:'Kalam', fontSize:9 }}>↗ ep01</div>}
                      <div style={{ position:'absolute', top:4, right:4, display:'flex', gap:3 }}>
                        <span className="skbtn tiny" style={{ fontSize:9, padding:'1px 5px' }}>＋ add</span>
                      </div>
                    </div>
                    <div className="row between center">
                      <span className="small" style={{ fontFamily:'Kalam', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.name}</span>
                      <span className="text-mute" style={{ fontSize:9, fontFamily:'Kalam' }}>·{t.kind}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="row between center pad-10" style={{ borderTop:'1.5px solid var(--ink)', background:'var(--paper-2)' }}>
              <span className="small text-mute" style={{ fontFamily:'Kalam' }}>Tip — drag any tile onto the canvas to use as a pose reference.</span>
              <div className="row gap-4 center">
                <Btn tiny onClick={onClose}>Cancel</Btn>
                <Btn tiny kind="accent">＋ Add 0 selected to project</Btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// FULLER ANIMATIC TOOLBAR — replaces the simpler Anim column when in canvas/both
// ============================================================================
const AnimaticBar = ({ playing, setPlaying, fps, setFps, onionMode, setOnionMode, frame, totalFrames, loop, setLoop }) => {
  const FPS_PRESETS = [1, 2, 4, 6, 8, 12, 16, 24];
  const ONION_MODES = [
    { id:'off',  label:'off',  ic:'◯' },
    { id:'past', label:'past', ic:'◀' },
    { id:'both', label:'both', ic:'◐' },
    { id:'next', label:'next', ic:'▶' },
  ];
  return (
    <div className="row center gap-8" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:7, padding:'4px 8px', flexWrap:'wrap' }}>
      {/* Play */}
      <div className="row gap-3 center">
        <Btn tiny>⏮</Btn>
        <span
          onClick={() => setPlaying(p => !p)}
          className="skbtn"
          style={{ background: playing ? 'var(--accent)' : 'var(--ink)', color:'#fff', borderColor:'var(--ink)', cursor:'pointer', fontSize:13, padding:'3px 12px' }}
        >{playing ? '❙❙' : '▶'} {playing ? 'pause' : 'play'}</span>
        <Btn tiny>⏭</Btn>
      </div>

      <div style={{ width:1, height:18, background:'var(--ink-mute)' }}/>

      {/* Frame counter */}
      <span className="small" style={{ fontFamily:'Kalam', minWidth:60, textAlign:'center' }}>
        <b>{String(frame+1).padStart(2,'0')}</b> <span className="text-mute">/ {totalFrames}</span>
      </span>

      <div style={{ width:1, height:18, background:'var(--ink-mute)' }}/>

      {/* FPS */}
      <span className="label-cap">fps</span>
      <div className="row gap-3 center" style={{ background:'var(--paper-2)', border:'1px solid var(--ink)', borderRadius:5, padding:'1px 4px' }}>
        <span onClick={() => setFps(Math.max(1, fps-1))} style={{ cursor:'pointer', fontSize:11 }}>−</span>
        <span style={{ fontFamily:'Kalam', fontSize:12, minWidth:18, textAlign:'center' }}>{fps}</span>
        <span onClick={() => setFps(Math.min(60, fps+1))} style={{ cursor:'pointer', fontSize:11 }}>+</span>
      </div>
      <div className="row gap-2 center" style={{ marginLeft:-2 }}>
        {FPS_PRESETS.slice(0,5).map(p => (
          <span
            key={p}
            onClick={() => setFps(p)}
            className="tag smaller"
            style={{ cursor:'pointer', padding:'1px 5px', background: fps===p ? 'var(--ink)' : 'var(--paper-2)', color: fps===p ? 'var(--paper)' : 'var(--ink-soft)' }}
          >{p}</span>
        ))}
      </div>

      <div style={{ width:1, height:18, background:'var(--ink-mute)' }}/>

      {/* Onion mode */}
      <span className="label-cap">onion</span>
      <div className="row gap-2 center" style={{ background:'var(--paper-2)', border:'1px solid var(--ink)', borderRadius:6, padding:1 }}>
        {ONION_MODES.map(m => (
          <span
            key={m.id}
            onClick={() => setOnionMode(m.id)}
            className="skbtn tiny"
            style={{
              cursor:'pointer', border:'none', borderRadius:4, padding:'1px 6px',
              background: onionMode === m.id ? 'var(--ink)' : 'transparent',
              color:      onionMode === m.id ? 'var(--paper)' : 'var(--ink-soft)',
              fontSize:10,
            }}
            title={`Onion: ${m.label}`}
          >{m.ic} {m.label}</span>
        ))}
      </div>

      <div style={{ width:1, height:18, background:'var(--ink-mute)' }}/>

      {/* Loop */}
      <span
        onClick={() => setLoop(l => !l)}
        className="skbtn tiny"
        style={{ cursor:'pointer', background: loop ? 'var(--accent-soft)' : undefined }}
        title="Loop on / off"
      >↻ loop {loop ? 'on' : 'off'}</span>

      <span className="grow"/>

      {/* Export */}
      <Btn tiny>↗ export GIF</Btn>
      <Btn tiny>↗ export PNG seq</Btn>
    </div>
  );
};

Object.assign(window, { StripView, VoiceOverRow, RefLibrary, AnimaticBar });
