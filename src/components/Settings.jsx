import { useTheme } from '../context/ThemeContext';
import { Check, RefreshCw, Monitor, Grid2X2, List } from 'lucide-react';
import '../styles/settings-page.css';

const accentOptions = [
  { name: 'Dusty Lavender', value: 'lavender', color: '#967DA9' },
  { name: 'Muted Mauve', value: 'mauve', color: '#A17B8F' },
  { name: 'Soft Sage', value: 'sage', color: '#82927A' },
  { name: 'Dusty Rose', value: 'rose', color: '#BE8C91' },
  { name: 'Slate Blue', value: 'blue', color: '#718BA5' }
];

function Settings() {
  const {
    theme,
    setTheme,
    accent,
    setAccent,
    fontSize,
    setFontSize,
    layout,
    setLayout,
    projectView,
    setProjectView,
    resetSettings
  } = useTheme();

  const activeAccent = accentOptions.find((option) => option.value === accent);

  function handleReset() {
    if (window.confirm('Reset all appearance and layout preferences to their defaults?')) {
      resetSettings();
    }
  }

  return (
    <div className="settings-page">
      <section className="settings-intro">
        <div className="settings-topline">
          <span>SETTINGS</span>
          <span>THE PORTFOLIO CONTROL ROOM</span>
        </div>

        <div className="settings-intro-content">
          <p className="settings-eyebrow">MAKE IT YOURS</p>
          <h1>Settings<span>.</span></h1>
          <p className="settings-intro-description">
            Fine-tune the way you experience this portfolio. Your preferences
            apply across the website and are saved automatically.
          </p>
        </div>

        <div className="settings-intro-bottom">
          <span>APPEARANCE / LAYOUT / ABOUT</span>
          <span>CHANGES APPLY SITE-WIDE</span>
        </div>
      </section>

      <section className="settings-section" aria-labelledby="appearance-heading">
        <div className="settings-section-heading">
          <div>
            <span className="settings-section-index">APPEARANCE</span>
            <h2 id="appearance-heading">Set the <span>mood.</span></h2>
          </div>
          <p>Choose the colours and reading experience used throughout the portfolio.</p>
        </div>

        <div className="settings-panel">
          <div className="setting-row">
            <div className="setting-copy">
              <label htmlFor="theme">Colour theme</label>
              <p>Choose light, dark, or follow your device preference.</p>
            </div>
            <select id="theme" value={theme} onChange={(event) => setTheme(event.target.value)}>
              <option value="system">System default</option>
              <option value="light">Light mode</option>
              <option value="dark">Dark mode</option>
            </select>
          </div>

          <div className="settings-divider" />

          <fieldset className="setting-fieldset">
            <legend>Accent palette</legend>
            <p className="setting-help">The selected accent is used for highlights, links and interactive details.</p>
            <div className="accent-options">
              {accentOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`accent-option ${accent === option.value ? 'selected' : ''}`}
                  onClick={() => setAccent(option.value)}
                  aria-pressed={accent === option.value}
                  aria-label={`${option.name}${accent === option.value ? ', selected' : ''}`}
                >
                  <span className="accent-circle" style={{ '--swatch': option.color }}>
                    {accent === option.value && <Check size={19} strokeWidth={2.4} />}
                  </span>
                  <span className="accent-name">{option.name}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="settings-divider" />

          <div className="setting-row">
            <div className="setting-copy">
              <label htmlFor="fontSize">Text size</label>
              <p>Adjust the base text size across pages.</p>
            </div>
            <select id="fontSize" value={fontSize} onChange={(event) => setFontSize(event.target.value)}>
              <option value="small">Small</option>
              <option value="default">Default</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>

        <div className="appearance-preview" aria-live="polite">
          <div className="preview-header">
            <span className="preview-label">LIVE PREVIEW</span>
            <span className="preview-indicator"><span className="preview-dot" /> CURRENT SETTINGS</span>
          </div>
          <div className="preview-content">
            <span className="preview-eyebrow">A PERSONAL DIGITAL SPACE</span>
            <h3>Designed with intention.</h3>
            <p>This preview updates as you change your theme, accent colour and text size.</p>
            <div className="preview-actions">
              <span className="preview-button">Explore projects</span>
              <span className="preview-link">Discover more ↗</span>
            </div>
            <div className="preview-current-settings">
              <span><strong>Theme</strong>{theme === 'system' ? 'System' : theme === 'dark' ? 'Dark' : 'Light'}</span>
              <span><strong>Accent</strong>{activeAccent?.name ?? 'Dusty Lavender'}</span>
              <span><strong>Text</strong>{fontSize}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="settings-section" aria-labelledby="layout-heading">
        <div className="settings-section-heading">
          <div>
            <span className="settings-section-index">LAYOUT</span>
            <h2 id="layout-heading">Find your <span>flow.</span></h2>
          </div>
          <p>Control page spacing and choose how project cards are displayed.</p>
        </div>

        <div className="settings-panel">
          <div className="setting-row">
            <div className="setting-copy">
              <label htmlFor="layout">Page spacing</label>
              <p>Compact brings content closer together; comfortable adds breathing room.</p>
            </div>
            <select id="layout" value={layout} onChange={(event) => setLayout(event.target.value)}>
              <option value="compact">Compact</option>
              <option value="comfortable">Comfortable</option>
            </select>
          </div>

          <div className="settings-divider" />

          <fieldset className="setting-fieldset">
            <legend>Project display</legend>
            <p className="setting-help">This preference changes the project collection on the Projects page.</p>
            <div className="view-options" role="group" aria-label="Project display">
              <button type="button" className={projectView === 'grid' ? 'view-option selected' : 'view-option'} onClick={() => setProjectView('grid')} aria-pressed={projectView === 'grid'}>
                <Grid2X2 size={19} />
                <span>Grid view</span>
                {projectView === 'grid' && <Check size={16} />}
              </button>
              <button type="button" className={projectView === 'list' ? 'view-option selected' : 'view-option'} onClick={() => setProjectView('list')} aria-pressed={projectView === 'list'}>
                <List size={19} />
                <span>List view</span>
                {projectView === 'list' && <Check size={16} />}
              </button>
            </div>
          </fieldset>
        </div>
      </section>

      <section className="settings-section" aria-labelledby="about-settings-heading">
        <div className="settings-section-heading">
          <div>
            <span className="settings-section-index">ABOUT</span>
            <h2 id="about-settings-heading">Behind the <span>portfolio.</span></h2>
          </div>
          <p>A little information about this website and the tools behind it.</p>
        </div>

        <div className="website-info">
          <article className="info-item"><span>PROJECT</span><h3>Developer Portfolio</h3><p>A personal space for projects, technical skills, education and achievements.</p></article>
          <article className="info-item"><span>TECHNOLOGY</span><h3>Built with</h3><p>React, Vite, JavaScript, React Router, HTML and CSS.</p></article>
          <article className="info-item"><span>EXPERIENCE</span><h3>Site-wide preferences</h3><p>Theme, accent palette, text size, spacing and project display preferences.</p></article>
          <article className="info-item"><span>STORAGE</span><h3>Saved automatically</h3><p>Your preferences are stored in this browser and restored when you return.</p></article>
        </div>
      </section>

      <section className="settings-reset" aria-labelledby="reset-heading">
        <div>
          <span className="settings-section-index">PREFERENCES</span>
          <h2 id="reset-heading">Start fresh?</h2>
          <p>Restore the default theme, accent, text size and layout preferences.</p>
        </div>
        <button type="button" className="reset-settings-btn" onClick={handleReset}>
          <RefreshCw size={16} strokeWidth={1.8} /> Reset to defaults
        </button>
      </section>

      <section className="settings-closing">
        <span><Monitor size={14} /> YOUR PREFERENCES, THROUGHOUT THE SITE</span>
        <h2>Your portfolio, <span>your way.</span></h2>
      </section>
    </div>
  );
}

export default Settings;
