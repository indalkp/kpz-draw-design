// wireframes-v3.jsx — V3a (final desktop) + V3c (script-only) — composed from sub-modules

const DEFAULT_LAYERS = [
  { id:'sketch', name:'Sketch',  visible:true,  opacity:100 },
  { id:'ink',    name:'Ink',     visible:true,  opacity:100 },
  { id:'color',  name:'Color',   visible:true,  opacity:80 },
  { id:'tone',   name:'Tone',    visible:true,  opacity:60 },
  { id:'bg',     name:'BG',      visible:true,  opacity:100 },
];
const DEFAULT_FRAMES = Array.from({ length: 8 }).map((_, i) => ({ id:i }));

const TOOL_LABELS = {
  brush:'Brush', pencil:'Pencil', ink:'Ink pen', eraser:'Eraser',
  fill:'Fill', picker:'Picker', lasso:'Lasso',
  text:'Text', shape:'Shape', hand:'Pan',
  frame:'Panel frame', speech:'Speech bubble', tone:'Screen tone',
  symmetry:'Symmetry', perspective:'Perspective', ruler:'Ruler',
  guides:'Guides', snap:'Snap',
};
const TOOL_CURSORS = {
  brush:'crosshair', pencil:'crosshair', ink:'crosshair',
  eraser:'cell', fill:'cell',
  picker:'crosshair', lasso:'crosshair',
  text:'text', shape:'crosshair',
  hand:'grab',
};

// ---------- V3a (FINAL desktop) ----------
const V3RefsFirst = () => {
  // ALL the state — whole prototype is interactive
  const [extrasOpen, setExtrasOpen] = React.useState(false);
  const [brushOpen, setBrushOpen]   = React.useState(false);
  const [mode, setMode]             = React.useState('both');
  const [view, setView]             = React.useState('board'); // board | strip
  const [activeTool, setActiveTool] = React.useState('brush');
  const [brushColor, setBrushColor] = React.useState('#1a1a1a');
  const [brushSize, setBrushSize]   = React.useState(8);

  const [layers, setLayers]         = React.useState(DEFAULT_LAYERS);
  const [activeLayer, setActiveLayer] = React.useState('sketch');

  const [frames, setFrames]         = React.useState(DEFAULT_FRAMES);
  const [frame, setFrame]           = React.useState(2);
  const [playing, setPlaying]       = React.useState(false);
  const [onionMode, setOnionMode]   = React.useState('both');
  const [fps, setFps]               = React.useState(12);
  const [loop, setLoop]             = React.useState(true);

  const addFrame = () => { setFrames(F => [...F, { id: Date.now() }]); setFrame(f => frames.length); };
  const dupFrame = () => { setFrames(F => { const c = [...F]; c.splice(frame+1, 0, { id: Date.now() }); return c; }); setFrame(f => f+1); };
  const delFrame = () => { setFrames(F => F.length > 1 ? F.filter((_, i) => i !== frame) : F); setFrame(f => Math.max(0, f-1)); };

  const [saveState, setSaveState]   = React.useState('saved');
  const [libraryOpen, setLibraryOpen] = React.useState(false);
  const [embedded, setEmbedded]     = React.useState(false);
  const [confirmLeave, setConfirmLeave] = React.useState(false);
  const cycleSave = () => setSaveState(s => s === 'saved' ? 'saving' : s === 'saving' ? 'offline' : 'saved');

  // Mark dirty on any edit — flips to 'saving' briefly, then back to 'saved'.
  // Embedded mode pauses cloud-save (offline-only) so it stays 'offline' instead.
  const saveTimer = React.useRef(null);
  const markDirty = React.useCallback(() => {
    if (embedded) { setSaveState('offline'); return; }
    setSaveState('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaveState('saved'), 700);
  }, [embedded]);
  React.useEffect(() => () => { if (saveTimer.current) clearTimeout(saveTimer.current); }, []);

  const addFrameDirty = () => { addFrame(); markDirty(); };
  const dupFrameDirty = () => { dupFrame(); markDirty(); };
  const delFrameDirty = () => { delFrame(); markDirty(); };
  const setActiveToolDirty = (t) => { setActiveTool(t); markDirty(); };
  const setBrushColorDirty = (c) => { setBrushColor(c); markDirty(); };
  const setBrushSizeDirty  = (s) => { setBrushSize(s); markDirty(); };

  const onionOn = onionMode !== 'off';
  const showPast = onionMode === 'past' || onionMode === 'both';
  const showNext = onionMode === 'next' || onionMode === 'both';

  // Auto-advance frame when playing
  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setFrame(f => {
      const next = f + 1;
      if (next >= frames.length) { if (loop) return 0; setPlaying(false); return f; }
      return next;
    }), 1000 / fps);
    return () => clearInterval(t);
  }, [playing, fps, loop, frames.length]);

  // Brush popover anchor
  const brushChipRef = React.useRef(null);

  const onSelectLayer = (id) => setActiveLayer(id);
  const onToggleVisible = (id) => setLayers(L => L.map(l => l.id === id ? { ...l, visible: !l.visible } : l));

  return (
    <div data-v3-root style={{ width: 1140, height: 740, background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:'8px 5px 9px 6px / 6px 9px 5px 8px', display:'flex', flexDirection:'column', position:'relative' }}>
      <V3Topbar
        mode={mode} onMode={setMode}
        saveState={saveState} onCycleSave={cycleSave}
        view={view} onView={setView}
        onOpenLibrary={() => setLibraryOpen(true)}
        embedded={embedded}
      />

      <div className="row grow" style={{ minHeight:0 }}>
        {/* LEFT — refs sidebar (only when not script-only) */}
        {mode !== 'script' && <RefsSidebar/>}

        {/* TOOL RAIL */}
        <ToolRail extrasOpen={extrasOpen} setExtrasOpen={setExtrasOpen} activeTool={activeTool} onTool={setActiveToolDirty}/>

        {/* CENTER — canvas (when in canvas/both mode) */}
        {mode !== 'script' && view === 'board' && (
          <div className="col grow" style={{ minWidth:0, position:'relative', padding:12, gap:8 }}>
            {/* Canvas toolbar — Undo/Redo + brush chip + colors */}
            <div className="row between center gap-8" style={{ background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:7, padding:'5px 10px' }}>
              <div className="row gap-6 center">
                <Btn tiny>↶</Btn><Btn tiny>↷</Btn>
                <div style={{ width:1, height:18, background:'var(--ink-mute)', margin:'0 2px' }}/>
                <span
                  ref={brushChipRef}
                  className="skbtn tiny"
                  onClick={() => setBrushOpen(o => !o)}
                  style={{ cursor:'pointer', background: brushOpen ? 'var(--accent-soft)' : undefined, position:'relative' }}
                  title={`Active tool: ${TOOL_LABELS[activeTool] || activeTool}`}
                >
                  <span style={{ display:'inline-block', width:12, height:12, borderRadius:'50%', background: brushColor, border:'1px solid var(--ink)', marginRight:4, verticalAlign:'middle' }}/>
                  {brushSize}px · 100% · {TOOL_LABELS[activeTool] || 'Brush'} ⚙
                </span>
              </div>
              <div className="row gap-4 center">
                {['#1a1a1a','#ff7a45','#e55353','#f5a623','#7ed321','#4a90e2'].map(c => (
                  <span key={c} onClick={() => setBrushColorDirty(c)} style={{ cursor:'pointer', outline: brushColor===c ? '2px solid var(--accent)' : 'none', outlineOffset:1, borderRadius:'50%' }}><Sw c={c}/></span>
                ))}
                <Btn tiny>＋</Btn>
              </div>
            </div>

            {/* Canvas with onion-skin ghost frames overlay */}
            <div style={{ position:'relative', flex:1, minHeight:0, cursor: TOOL_CURSORS[activeTool] || 'crosshair' }}>
              <CanvasMock label={`Frame ${frame+1} · ${TOOL_LABELS[activeTool] || 'Brush'} — ${mode === 'canvas' ? 'canvas only' : 'Mira at the door'}`} hideHint={false}>
                {/* Onion skin ghosts */}
                {showPast && frame > 0 && (
                  <div style={{ position:'absolute', inset:8, opacity:0.18, pointerEvents:'none' }}>
                    <svg viewBox="0 0 200 120" style={{ width:'100%', height:'100%' }}>
                      <g fill="none" stroke="#ff5555" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M28 88 Q 50 50 80 60"/><circle cx="98" cy="40" r="8"/>
                      </g>
                    </svg>
                  </div>
                )}
                {showNext && frame < frames.length-1 && (
                  <div style={{ position:'absolute', inset:8, opacity:0.18, pointerEvents:'none' }}>
                    <svg viewBox="0 0 200 120" style={{ width:'100%', height:'100%' }}>
                      <g fill="none" stroke="#3a8" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M32 92 Q 52 52 82 64"/><circle cx="102" cy="42" r="8"/>
                      </g>
                    </svg>
                  </div>
                )}
              </CanvasMock>
            </div>

            {/* Frame timeline */}
            <VoiceOverRow frame={frame} totalFrames={frames.length} fps={fps} micBlocked={embedded}/>

            <AnimaticBar
              playing={playing} setPlaying={setPlaying}
              fps={fps} setFps={setFps}
              onionMode={onionMode} setOnionMode={setOnionMode}
              loop={loop} setLoop={setLoop}
              frame={frame} totalFrames={frames.length}
            />

            <FrameTimeline frames={frames} frame={frame} setFrame={setFrame} onionOn={onionOn} fps={fps} setFps={setFps} onAddFrame={addFrameDirty}/>

            <BrushPopover
              open={brushOpen}
              onClose={() => setBrushOpen(false)}
              anchorRef={brushChipRef}
              color={brushColor} setColor={setBrushColorDirty}
              size={brushSize}  setSize={setBrushSizeDirty}
            />
          </div>
        )}

        {mode !== 'script' && view === 'strip' && (
          <StripView frame={frame} setFrame={setFrame} totalFrames={frames.length}/>
        )}

        {/* SCRIPT-ONLY mode — center pane is the script (shared component) */}
        {mode === 'script' && <ScriptView size="md"/>}

        {/* ANIMATION COLUMN — between canvas and right panel (only in canvas/both) */}
        {mode !== 'script' && view === 'board' && (
          <AnimColumn onionOn={onionOn} setOnionOn={() => setOnionMode(m => m === 'off' ? 'both' : 'off')} playing={playing} setPlaying={setPlaying} frame={frame} setFrame={setFrame} totalFrames={frames.length} onAddFrame={addFrameDirty} onDupFrame={dupFrameDirty} onDelFrame={delFrameDirty}/>
        )}

        {/* RIGHT — layers + script preview */}
        <RightPanel showScript={mode === 'both'} layers={layers} activeLayerId={activeLayer} onSelectLayer={onSelectLayer} onToggleVisible={onToggleVisible}/>
      </div>

      {/* Annotations */}
      <Pin x={140} y={170} w={210} rot={-2}>Cards collapsed by default \u2022 click to expand. <b>Per-card zoom slider</b> like the original.</Pin>
      <Pin x={50} y={420} w={170} rot={1.5}>Hover any card → <b>✎ edit</b> + <b>↗ open on canvas</b></Pin>
      <Pin x={332} y={300} w={150} rot={1.5}>Vertical tool rail — click » to expand</Pin>
      <Pin x={460} y={210} w={170} rot={-1.2}>Brush popover has a <b>caret</b> pointing back to the chip — clearly its child.</Pin>
      <Pin x={530} y={130} w={150} rot={1.5}>Undo / Redo with brush + colors — close to where you draw</Pin>
      <Pin x={300} y={56} w={150} rot={-1.5}>📚 <b>Library</b> — cross-project refs browser</Pin>
      <Pin x={650} y={56} w={170} rot={-1.5}>▒ <b>Strip view</b> — vertical scroll like a comic</Pin>
      <Pin x={520} y={410} w={170} rot={-1.5}>🎤 <b>Voice-over</b> — record / upload / duration</Pin>
      <Pin x={520} y={490} w={170} rot={1.2}>Animatic bar — Play, FPS, onion modes, loop, export</Pin>
      <Pin x={865} y={520} w={170} rot={-1.2}>Animation column — quick frame ops</Pin>
      <Pin x={210} y={56} w={170} rot={1.5}>Save indicator — click to cycle (demo).</Pin>

      <RefLibrary open={libraryOpen} onClose={() => setLibraryOpen(false)}/>

      {/* Demo toggle to flip iframe-embed state — bottom-right corner */}
      <span
        onClick={() => setEmbedded(e => !e)}
        title="Toggle iframe-embed simulation (demo)"
        className="skbtn tiny"
        style={{
          position:'absolute', right:10, bottom:10, zIndex:7, cursor:'pointer',
          background: embedded ? 'var(--accent)' : undefined, color: embedded ? '#fff' : undefined,
        }}
      >⌘ embed: {embedded ? 'on' : 'off'}</span>

      {/* Demo button to fire the dirty-leave confirm modal */}
      <span
        onClick={() => setConfirmLeave(true)}
        title="Preview the unsaved-changes modal"
        className="skbtn tiny"
        style={{ position:'absolute', right:120, bottom:10, zIndex:7, cursor:'pointer' }}
      >⚠ leave demo</span>

      <DirtyLeaveModal open={confirmLeave} onClose={() => setConfirmLeave(false)} onSave={() => { setSaveState('saving'); setConfirmLeave(false); setTimeout(() => setSaveState('saved'), 600); }}/>
    </div>
  );
};

// ---------- V3c (SCRIPT-ONLY) — separate artboard, mode pre-set ----------
const V3VarC = () => {
  const [extrasOpen, setExtrasOpen] = React.useState(false);
  const [activeTool, setActiveTool] = React.useState('brush');
  const [layers, setLayers]         = React.useState(DEFAULT_LAYERS);
  const [activeLayer, setActiveLayer] = React.useState('sketch');
  const [saveState, setSaveState]   = React.useState('saved');
  const [mode, setMode]             = React.useState('script');
  const cycleSave = () => setSaveState(s => s === 'saved' ? 'saving' : s === 'saving' ? 'offline' : 'saved');

  return (
    <div data-v3-root style={{ width: 1140, height: 740, background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:'8px 5px 9px 6px / 6px 9px 5px 8px', display:'flex', flexDirection:'column', position:'relative' }}>
      <V3Topbar mode={mode} onMode={setMode} saveState={saveState} onCycleSave={cycleSave}/>
      <div className="row grow" style={{ minHeight:0 }}>
        <ToolRail extrasOpen={extrasOpen} setExtrasOpen={setExtrasOpen} activeTool={activeTool} onTool={setActiveTool}/>
        <ScriptView size="lg"/>
        <RightPanel showScript={false} layers={layers} activeLayerId={activeLayer} onSelectLayer={setActiveLayer} onToggleVisible={(id) => setLayers(L => L.map(l => l.id === id ? { ...l, visible: !l.visible } : l))}/>
      </div>
      <Pin x={400} y={56} w={170} rot={-1.5}>Mode = Script only — canvas hidden, focus on writing</Pin>
      <Pin x={332} y={300} w={150} rot={1.5}>Tools stay reachable — switch back anytime</Pin>
    </div>
  );
};

Object.assign(window, { V3RefsFirst, V3VarC });
