// wireframes-v3.jsx — V3a (final desktop) + V3c (script-only) — composed from sub-modules

const DEFAULT_LAYERS = [
  { id:'fx',     kind:'group', name:'FX', expanded:true, blend:'Screen', opacity:90, visible:true,
    children:[
      { id:'glow', name:'Glow',  visible:true,  opacity:80,  blend:'Screen',   thumbColor:'#fff3a0' },
      { id:'dust', name:'Dust',  visible:true,  opacity:40,  blend:'Add',      thumbColor:'#e8e6e0' },
    ]
  },
  { id:'ink',    name:'Ink',     visible:true,  opacity:100, blend:'Normal',   thumbColor:'#1a1a1a' },
  { id:'sketch', name:'Sketch',  visible:true,  opacity:100, blend:'Multiply', thumbColor:'#bca982', mask:true },
  { id:'color',  kind:'group', name:'Color', expanded:true, blend:'Normal', opacity:100, visible:true,
    children:[
      { id:'flats',   name:'Flats',   visible:true, opacity:100, blend:'Normal',   thumbColor:'#f5d8c0', clipped:true },
      { id:'shadows', name:'Shadows', visible:true, opacity:60,  blend:'Multiply', thumbColor:'#caa07a', clipped:true },
      { id:'lights',  name:'Lights',  visible:true, opacity:50,  blend:'Screen',   thumbColor:'#fbe8d4', clipped:true },
    ]
  },
  { id:'tone',   name:'Tone',    visible:true,  opacity:60,  blend:'Multiply', thumbColor:'#d8d4cc' },
  { id:'bg',     name:'BG',      visible:true,  opacity:100, blend:'Normal',   thumbColor:'#f6efe2', locked:true },
];
const DEFAULT_FRAMES = Array.from({ length: 8 }).map((_, i) => ({ id:i }));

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
  const [activeLayer, setActiveLayer] = React.useState('ink');

  const [frame, setFrame]           = React.useState(2);
  const [playing, setPlaying]       = React.useState(false);
  const [onionMode, setOnionMode]   = React.useState('both');
  const [fps, setFps]               = React.useState(12);
  const [loop, setLoop]             = React.useState(true);

  const [saveState, setSaveState]   = React.useState('saved');
  const [libraryOpen, setLibraryOpen] = React.useState(false);
  const [galleryOpen, setGalleryOpen] = React.useState(false);
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [settings, setSettings] = React.useState({
    pins: true, confirmDelete: true, theme:'light', accent:'#ff7a45', texture:false,
    autosave: true, saveInterval: 30, syncOpen: true,
    noiseSup: true, autoTrim: false, penTouch: false,
  });
  const cycleSave = () => setSaveState(s => s === 'saved' ? 'saving' : s === 'saving' ? 'offline' : 'saved');

  // Collapsible side panels — give the canvas more breathing room
  const [leftOpen, setLeftOpen]   = React.useState(true);
  const [rightOpen, setRightOpen] = React.useState(true);

  const onionOn = onionMode !== 'off';
  const showPast = onionMode === 'past' || onionMode === 'both';
  const showNext = onionMode === 'next' || onionMode === 'both';
  const transformActive = activeTool === 'transform' || activeTool === 'select-rect' || activeTool === 'select-free' || activeTool === 'magic-wand';

  // Auto-advance frame when playing
  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setFrame(f => {
      const next = f + 1;
      if (next >= DEFAULT_FRAMES.length) { if (loop) return 0; setPlaying(false); return f; }
      return next;
    }), 1000 / fps);
    return () => clearInterval(t);
  }, [playing, fps, loop]);

  // Brush popover anchor
  const brushChipRef = React.useRef(null);

  return (
    <div data-v3-root style={{ width: 1140, height: 760, background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:'8px 5px 9px 6px / 6px 9px 5px 8px', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
      <V3Topbar
        mode={mode} onMode={setMode}
        saveState={saveState} onCycleSave={cycleSave}
        view={view} onView={setView}
        onOpenLibrary={() => setLibraryOpen(true)}
        onOpenGallery={() => setGalleryOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        theme={settings.theme}
      />

      <div className="row grow" style={{ minHeight:0 }}>
        {/* LEFT — refs sidebar (collapsible; slim strip when closed) */}
        {mode !== 'script' && (leftOpen
          ? <RefsSidebar onCollapse={() => setLeftOpen(false)}/>
          : <CollapsedRail side="left" label="Cast & References" icon="👥" onExpand={() => setLeftOpen(true)}/>
        )}

        {/* TOOL RAIL */}
        <ToolRail extrasOpen={extrasOpen} setExtrasOpen={setExtrasOpen} activeTool={activeTool} onTool={setActiveTool} scriptMode={mode === 'script'}/>

        {/* CENTER — canvas (when in canvas/both mode) */}
        {mode !== 'script' && view === 'board' && (
          <div className="col grow" style={{ minWidth:0, position:'relative', padding:12, gap:8 }}>
            {/* Unified canvas toolbar — Undo/Redo + brush chip + transport + frames + fps + onion + more */}
            <UnifiedAnimBar
              frames={DEFAULT_FRAMES}
              frame={frame} setFrame={setFrame}
              playing={playing} setPlaying={setPlaying}
              fps={fps} setFps={setFps}
              onionMode={onionMode} setOnionMode={setOnionMode}
              loop={loop} setLoop={setLoop}
              totalFrames={DEFAULT_FRAMES.length}
              leadingSlot={
                <div className="row gap-4 center">
                  <Btn tiny title="Undo  ⌘Z">↶</Btn><Btn tiny title="Redo  ⇧⌘Z">↷</Btn>
                  <span
                    ref={brushChipRef}
                    className="skbtn tiny"
                    onClick={() => setBrushOpen(o => !o)}
                    title="Brush — click to open color picker & size"
                    style={{ cursor:'pointer', background: brushOpen ? 'var(--accent-soft)' : undefined, display:'inline-flex', alignItems:'center', gap:5, padding:'2px 6px' }}
                  >
                    <span style={{ display:'inline-block', width:13, height:13, borderRadius:'50%', background: brushColor, border:'1.5px solid var(--ink)' }}/>
                    <span>{brushSize}px ⚙</span>
                  </span>
                </div>
              }
            />

            {/* Canvas with onion-skin ghost frames overlay */}
            <div style={{ position:'relative', flex:1, minHeight:0 }}>
              <CanvasMock label={`Frame ${frame+1} — ${mode === 'canvas' ? 'canvas only' : 'Mira at the door'}`} hideHint={false}>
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
                {showNext && frame < DEFAULT_FRAMES.length-1 && (
                  <div style={{ position:'absolute', inset:8, opacity:0.18, pointerEvents:'none' }}>
                    <svg viewBox="0 0 200 120" style={{ width:'100%', height:'100%' }}>
                      <g fill="none" stroke="#3a8" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M32 92 Q 52 52 82 64"/><circle cx="102" cy="42" r="8"/>
                      </g>
                    </svg>
                  </div>
                )}
                {/* Transform / selection handles */}
                {transformActive && <TransformOverlay tool={activeTool}/>}
              </CanvasMock>
            </div>

            {/* Voice-over (panel-level: caption + audio) */}
            <VoiceOverRow frame={frame} totalFrames={DEFAULT_FRAMES.length} fps={fps}/>

            <BrushPopover
              open={brushOpen}
              onClose={() => setBrushOpen(false)}
              anchorRef={brushChipRef}
              color={brushColor} setColor={setBrushColor}
              size={brushSize}  setSize={setBrushSize}
            />
          </div>
        )}

        {mode !== 'script' && view === 'strip' && (
          <StripView frame={frame} setFrame={setFrame} totalFrames={DEFAULT_FRAMES.length}/>
        )}

        {/* SCRIPT-ONLY mode — center pane is the script (shared component) */}
        {mode === 'script' && <ScriptView size="md"/>}

        {/* Vertical animation column removed — all controls live in the single bar below the canvas */}

        {/* RIGHT — layers + script preview (collapsible) */}
        {rightOpen ? (
          <RightPanel
            showScript={mode === 'both'}
            layers={layers} setLayers={setLayers}
            activeLayerId={activeLayer} setActiveLayerId={setActiveLayer}
            onOpenScriptOnly={() => setMode('script')}
            onCollapse={() => setRightOpen(false)}
          />
        ) : (
          <CollapsedRail side="right" label="Layers & Script" icon="≡" onExpand={() => setRightOpen(true)}/>
        )}
      </div>

      {/* Annotations */}
      {settings.pins && (<>
      <Pin x={140} y={170} w={210} rot={-2}>Cards collapsed by default \u2022 click to expand. <b>Per-card zoom slider</b> like the original.</Pin>
      <Pin x={50} y={420} w={170} rot={1.5}>Hover any card → <b>✎ edit</b> + <b>↗ open on canvas</b></Pin>
      <Pin x={332} y={300} w={150} rot={1.5}>Vertical tool rail — click » to expand</Pin>
      <Pin x={460} y={210} w={170} rot={-1.2}>Brush popover has a <b>caret</b> pointing back to the chip — clearly its child.</Pin>
      <Pin x={530} y={130} w={210} rot={1.5}><b>One unified canvas toolbar</b> — undo/redo, brush, transport, frames, fps, onion. No empty space, no duplicates.</Pin>
      <Pin x={300} y={56} w={150} rot={-1.5}>📚 <b>Library</b> — cross-project refs browser</Pin>
      <Pin x={650} y={56} w={170} rot={-1.5}>▒ <b>Strip view</b> — vertical scroll like a comic</Pin>
      <Pin x={520} y={410} w={170} rot={-1.5}>🎤 <b>Voice-over</b> — record / upload / duration</Pin>
      <Pin x={520} y={490} w={210} rot={1.2}>Voice-over row — record / upload / per-panel duration.</Pin>
      <Pin x={210} y={56} w={170} rot={1.5}>Save indicator — click to cycle (demo).</Pin>
      <Pin x={920} y={210} w={200} rot={-1.5}><b>Layer groups</b> with blend modes, opacity, mask & clip. Try ▾ on the active row.</Pin>
      <Pin x={1010} y={56} w={130} rot={-1.5}>Profile → <b>My projects</b> · <b>Settings</b></Pin>
      </>)}

      <RefLibrary open={libraryOpen} onClose={() => setLibraryOpen(false)}/>
      <ProjectGallery open={galleryOpen} onClose={() => setGalleryOpen(false)}/>
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} settings={settings} setSettings={setSettings}/>
    </div>
  );
};

// ---------- V3c (SCRIPT-ONLY) — separate artboard, mode pre-set ----------
const V3VarC = () => {
  const [extrasOpen, setExtrasOpen] = React.useState(false);
  const [activeTool, setActiveTool] = React.useState('brush');
  const [layers, setLayers]         = React.useState(DEFAULT_LAYERS);
  const [activeLayer, setActiveLayer] = React.useState('ink');
  const [saveState, setSaveState]   = React.useState('saved');
  const [mode, setMode]             = React.useState('script');
  const [galleryOpen, setGalleryOpen] = React.useState(false);
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [settings, setSettings] = React.useState({
    pins: true, confirmDelete: true, theme:'light', accent:'#ff7a45', texture:false,
    autosave: true, saveInterval: 30, syncOpen: true,
    noiseSup: true, autoTrim: false, penTouch: false,
  });
  const cycleSave = () => setSaveState(s => s === 'saved' ? 'saving' : s === 'saving' ? 'offline' : 'saved');

  return (
    <div data-v3-root style={{ width: 1140, height: 760, background:'var(--paper-2)', border:'1.5px solid var(--ink)', borderRadius:'8px 5px 9px 6px / 6px 9px 5px 8px', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
      <V3Topbar
        mode={mode} onMode={setMode}
        saveState={saveState} onCycleSave={cycleSave}
        onOpenGallery={() => setGalleryOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        theme={settings.theme}
      />
      <div className="row grow" style={{ minHeight:0 }}>
        <ToolRail extrasOpen={extrasOpen} setExtrasOpen={setExtrasOpen} activeTool={activeTool} onTool={setActiveTool} scriptMode/>
        <ScriptView size="lg"/>
        <RightPanel
          showScript={false}
          layers={layers} setLayers={setLayers}
          activeLayerId={activeLayer} setActiveLayerId={setActiveLayer}
        />
      </div>
      <Pin x={400} y={56} w={170} rot={-1.5}>Mode = Script only — canvas hidden, focus on writing</Pin>
      <Pin x={332} y={300} w={170} rot={1.5}>Tool rail switches to <b>script tools</b> in script mode — format, blocks, screenplay markers</Pin>

      <ProjectGallery open={galleryOpen} onClose={() => setGalleryOpen(false)}/>
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} settings={settings} setSettings={setSettings}/>
    </div>
  );
};

Object.assign(window, { V3RefsFirst, V3VarC });
