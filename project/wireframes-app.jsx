// wireframes-app.jsx — top-level app composition (V3a + V3c + Mobile + iPad)
// Normal vertical-scroll layout (replaces the pan/zoom design canvas) so the
// user can mouse-wheel through every section without fighting Figma controls.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showAnnotations": true,
  "paperBg": true,
  "fontMode": "kalam"
}/*EDITMODE-END*/;

function PageHeader() {
  return (
    <div style={{
      borderBottom:'1.5px solid #1f1d1b',
      padding:'40px 60px 32px',
      background:'linear-gradient(180deg, #fdfcf9 0%, #f5f2ec 100%)',
    }}>
      <div className="row between center" style={{ gap:24, flexWrap:'wrap' }}>
        <div className="col" style={{ gap:6, maxWidth:780 }}>
          <span className="label-cap" style={{ fontSize:11 }}>kpz-draw redesign · low-fi wireframes</span>
          <h1 style={{
            fontFamily:'Caveat, cursive', fontSize:54, lineHeight:1, margin:0,
            color:'#1f1d1b',
          }}>KPZ Draw — Final Wireframes</h1>
          <p style={{ fontFamily:'Kalam, sans-serif', fontSize:15, color:'#4a4540', margin:'4px 0 0', lineHeight:1.45 }}>
            Interactive prototype — scroll down to walk through the full design (desktop · mobile · iPad).
            Click anything: open the profile menu, drag the zoom slider, switch tabs, scrub frames, change layers, toggle blend modes.
          </p>
        </div>
        <div className="col gap-6" style={{ minWidth:220 }}>
          <a href="#desktop"  className="skbtn">① Desktop · V3a</a>
          <a href="#mobile"   className="skbtn">② Mobile · 6 screens</a>
          <a href="#ipad"     className="skbtn">③ iPad</a>
          <a href="#analysis" className="skbtn">④ Analysis & approach</a>
        </div>
      </div>
    </div>
  );
}

function Section({ id, num, title, subtitle, children }) {
  return (
    <section id={id} style={{
      borderBottom:'1.5px solid rgba(31,29,27,0.35)',
      padding:'48px 60px 56px',
      background: num % 2 === 0 ? '#f5f2ec' : '#fdfcf9',
    }}>
      <div className="col gap-6" style={{ maxWidth:980, marginBottom:24 }}>
        <span className="label-cap">section {String(num).padStart(2, '0')}</span>
        <h2 style={{ fontFamily:'Caveat, cursive', fontSize:38, lineHeight:1, margin:0, color:'#1f1d1b' }}>{title}</h2>
        {subtitle && <p style={{ fontFamily:'Kalam, sans-serif', fontSize:14, color:'#4a4540', margin:0, lineHeight:1.5, maxWidth:780 }}>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function ArtboardCard({ label, width, height, padding = 20, bg = '#f0eee9', children }) {
  return (
    <div className="col" style={{ gap:6, flexShrink:0 }}>
      <div className="row between center" style={{ width, fontFamily:'Kalam, sans-serif', fontSize:11, color:'#8a857d', textTransform:'uppercase', letterSpacing:1 }}>
        <span>{label}</span>
        <span>{width} × {height}</span>
      </div>
      <div style={{
        width, height, padding, background: bg,
        border:'1.5px solid #1f1d1b',
        borderRadius:'5px 9px 6px 8px / 8px 6px 9px 5px',
        boxShadow:'4px 6px 0 rgba(31,29,27,0.10)',
        position:'relative',
        boxSizing:'border-box',
        overflow:'hidden',
      }}>
        {children}
      </div>
    </div>
  );
}

function PageFooter() {
  return (
    <footer style={{
      padding:'40px 60px 60px', background:'#1f1d1b', color:'#f5f2ec',
      borderTop:'1.5px solid #1f1d1b',
    }}>
      <div className="row between" style={{ gap:32, flexWrap:'wrap' }}>
        <div className="col gap-6" style={{ maxWidth:480 }}>
          <span style={{ fontFamily:'Caveat, cursive', fontSize:32, color:'#fdfcf9' }}>End of wireframes</span>
          <p style={{ fontFamily:'Kalam, sans-serif', fontSize:13, color:'#bca982', margin:0, lineHeight:1.5 }}>
            Low-fi sketchy explorations for the kpz-draw redesign. Annotations (post-it notes) can be hidden via the Tweaks panel in the bottom-right.
            Open any modal (My projects · Settings) from the profile chip in the V3a topbar.
          </p>
        </div>
        <div className="col gap-4" style={{ fontFamily:'Kalam, sans-serif', fontSize:12, color:'#bca982' }}>
          <span style={{ color:'#fdfcf9' }}>Sections</span>
          <a href="#desktop"   style={{ color:'#bca982' }}>Desktop · V3a (final)</a>
          <a href="#mobile"    style={{ color:'#bca982' }}>Mobile · 6 screens</a>
          <a href="#ipad"      style={{ color:'#bca982' }}>iPad layout</a>
          <a href="#analysis"  style={{ color:'#bca982' }}>Analysis & approach</a>
        </div>
        <div className="col gap-4" style={{ fontFamily:'Kalam, sans-serif', fontSize:12, color:'#bca982' }}>
          <span style={{ color:'#fdfcf9' }}>Source</span>
          <span>github.com/indalkp/kpz-draw</span>
          <span>v3.8.2 → v3.10 redesign</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const { values, setValue } = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    if (values.fontMode === 'caveat') {
      document.body.style.fontFamily = "'Caveat', cursive";
    } else if (values.fontMode === 'arch') {
      document.body.style.fontFamily = "'Architects Daughter', cursive";
    } else {
      document.body.style.fontFamily = "'Kalam', sans-serif";
    }
    document.body.classList.toggle('hide-pins', !values.showAnnotations);
    document.body.classList.toggle('paper-bg', !!values.paperBg);
  }, [values]);

  return (
    <>
      <style>{`
        body.hide-pins .pin{display:none}
        html, body { height: auto; overflow: auto; background:#f0eee9; }
        body.paper-bg { background:#f0eee9; }
        body:not(.paper-bg) { background:#1a1a1a; }
        #root { min-height:100vh; }
        .page-scroll { width: 100%; min-height: 100vh; }
        .scroll-row { display:flex; gap:32px; overflow-x:auto; padding-bottom:8px; scrollbar-width:thin; }
        .scroll-row::-webkit-scrollbar { height:10px; }
        .scroll-row::-webkit-scrollbar-thumb { background:#bca982; border-radius:5px; }
        .scroll-row::-webkit-scrollbar-track { background:transparent; }
        section a:hover { color:#fff !important; }
      `}</style>

      <div className="page-scroll">
        <PageHeader />

        <Section id="desktop" num={1}
          title="Desktop · V3a (final)"
          subtitle="Vertical tool rail · Cast & References as a self-contained editor with per-card zoom · animation/onion-skin column · save indicator · brush popover with caret. The whole layout is interactive — click around. V3c shows the same shell with mode set to 'Script only'.">
          <div className="scroll-row">
            <ArtboardCard label="V3a · Final desktop" width={1180} height={900}>
              <VHead num="3a" name="Final desktop" tagline="Click cards, drag the zoom slider, switch tabs, toggle layers, scrub frames, change save state. Everything responds." tags={[{label:'interactive'},{label:'final', kind:'acc'}]}/>
              <V3RefsFirst />
            </ArtboardCard>
            <ArtboardCard label="V3c · Script-only mode" width={1180} height={900}>
              <VHead num="3c" name="Script-only mode" tagline="Same shell — mode toggle set to 'Script only'. Canvas hides, script takes the center pane for distraction-free writing." tags={[{label:'writing focus', kind:'acc'}]}/>
              <V3VarC />
            </ArtboardCard>
          </div>
        </Section>

        <Section id="mobile" num={2}
          title="Mobile · 6 screens"
          subtitle="Drawing · Script · Refs list · Character editor · Project (save & export) · Empty state. Tap the dock at the bottom of each phone to switch screens — they're all live.">
          <div className="scroll-row">
            <ArtboardCard label="Mobile · interactive set (all 6)" width={1180} height={1560} bg="#fdfcf9" padding={0}>
              <div style={{ height:'100%', overflow:'auto' }}><MobileSet /></div>
            </ArtboardCard>
          </div>
        </Section>

        <Section id="ipad" num={3}
          title="iPad · same layout, larger viewport"
          subtitle="Adapted from mobile — bottom dock + edge-peek drawers. No radial dial. Tap-target sized for a stylus.">
          <div className="scroll-row">
            <ArtboardCard label="iPad · final" width={1180} height={900} bg="#fdfcf9" padding={20}>
              <div style={{ display:'flex', justifyContent:'center', height:'100%' }}>
                <IPadFrame />
              </div>
            </ArtboardCard>
          </div>
        </Section>

        <Section id="analysis" num={4}
          title="Analysis & approach"
          subtitle="What v3.8.2 of kpz-draw struggles with today, and how V3a addresses each issue. Useful as a quick before/after summary.">
          <div className="scroll-row">
            <ArtboardCard label="① Issues found · fixes applied" width={980} height={760} bg="#fdfcf9" padding={20}>
              <div style={{ height:'100%', overflow:'auto' }}>
                <Issues />
              </div>
            </ArtboardCard>
          </div>
        </Section>

        <PageFooter />
      </div>

      <TweaksPanel title="Wireframe display">
        <TweakSection title="View">
          <TweakToggle label="Show annotations (post-its)" value={values.showAnnotations} onChange={v => setValue('showAnnotations', v)} />
          <TweakToggle label="Paper background" value={values.paperBg} onChange={v => setValue('paperBg', v)} />
          <TweakRadio label="Hand font" value={values.fontMode} onChange={v => setValue('fontMode', v)} options={[
            {value:'kalam', label:'Kalam'},
            {value:'caveat', label:'Caveat'},
            {value:'arch', label:'Architects'},
          ]}/>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
