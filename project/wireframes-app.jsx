// wireframes-app.jsx — top-level app composition (V3a + V3c + Mobile + iPad)

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showAnnotations": true,
  "paperBg": true,
  "theme": "light",
  "fontMode": "kalam"
}/*EDITMODE-END*/;

function App() {
  const [values, setValue] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    // Theme drives the :root vs [data-theme="dark"] CSS-var palette
    document.documentElement.setAttribute('data-theme', values.theme || 'light');
    document.body.style.background = values.paperBg ? 'var(--page-bg)' : (values.theme === 'dark' ? '#000' : '#1a1a1a');
    if (values.fontMode === 'caveat') {
      document.body.style.fontFamily = "'Caveat', cursive";
    } else if (values.fontMode === 'arch') {
      document.body.style.fontFamily = "'Architects Daughter', cursive";
    } else {
      document.body.style.fontFamily = "'Kalam', sans-serif";
    }
    document.body.classList.toggle('hide-pins', !values.showAnnotations);
  }, [values]);

  const toggleTheme = () => setValue('theme', (values.theme || 'light') === 'light' ? 'dark' : 'light');

  return (
    <>
      <style>{`body.hide-pins .pin{display:none}`}</style>

      <span className="theme-toggle" onClick={toggleTheme} title="Toggle light / dark theme">
        {(values.theme || 'light') === 'dark' ? '☀ light' : '☾ dark'}
      </span>

      <DesignCanvas>
        <DCSection id="intro" title="KPZ Draw — Final Wireframes" subtitle="Low-fi · interactive prototype. Click any artboard's expand icon to view fullscreen. Toggle Tweaks (top-right) to hide annotations.">
          <DCArtboard id="issues" label="① Analysis & approach" width={980} height={760}>
            <div style={{ padding: 20, height:'100%', overflow:'auto', background:'var(--paper)' }}>
              <Issues />
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="desktop" title="Desktop · V3a (final)" subtitle="Vertical tool rail · Cast & References as a self-contained editor with per-card zoom · animation/onion-skin column · save indicator · brush popover with caret. The whole thing is interactive — click around.">
          <DCArtboard id="v3a" label="V3a · Final" width={1180} height={780}>
            <div style={{ padding:20, background:'var(--page-bg)', height:'100%' }}>
              <VHead num="3a" name="Final desktop" tagline="Click cards, drag the zoom slider, switch tabs, toggle layers, scrub frames, change save state. Everything responds." tags={[{label:'interactive'},{label:'final', kind:'acc'}]}/>
              <V3RefsFirst />
            </div>
          </DCArtboard>
          <DCArtboard id="v3c" label="V3c · Script-only mode" width={1180} height={780}>
            <div style={{ padding:20, background:'var(--page-bg)', height:'100%' }}>
              <VHead num="3c" name="Script-only mode" tagline="Same shell — mode toggle set to 'Script only'. Canvas hides, script takes the center pane for distraction-free writing." tags={[{label:'writing focus', kind:'acc'}]}/>
              <V3VarC />
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="mobile" title="Mobile · 6 screens" subtitle="Drawing · Script · Refs list · Character editor · Project (save & export) · Empty state. Tap the dock to switch screens inside each phone.">
          <DCArtboard id="m1" label="Mobile · interactive set" width={1180} height={760}>
            <div style={{ background:'var(--paper)', height:'100%' }}>
              <MobileSet />
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="ipad" title="iPad · same layout, larger viewport" subtitle="Adapted from mobile — bottom dock + edge-peek drawers. No radial dial.">
          <DCArtboard id="ipad1" label="iPad · final" width={1180} height={900}>
            <div style={{ background:'var(--paper)', height:'100%', display:'flex', justifyContent:'center', padding:20 }}>
              <IPadFrame />
            </div>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Wireframe display">
        <TweakSection title="View">
          <TweakToggle label="Show annotations (post-its)" value={values.showAnnotations} onChange={v => setValue('showAnnotations', v)} />
          <TweakToggle label="Paper background" value={values.paperBg} onChange={v => setValue('paperBg', v)} />
          <TweakRadio label="Theme" value={values.theme || 'light'} onChange={v => setValue('theme', v)} options={[
            {value:'light', label:'Light'},
            {value:'dark',  label:'Dark'},
          ]}/>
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
