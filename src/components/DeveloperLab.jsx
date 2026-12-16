
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Palette,
  Type,
  Move,
  ArrowUpRight,
  FlaskConical,
  RotateCcw
} from 'lucide-react';

import '../styles/developer-lab.css';

function DeveloperLab() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#experiments') {
      requestAnimationFrame(() => {
        document.getElementById('experiments')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [location.hash]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [accentColor, setAccentColor] = useState('#3157FF');
  const [previewText, setPreviewText] = useState('Ideas into interfaces.');
  const [motionActive, setMotionActive] = useState(false);

  const experiments = [
    {
      number: '01',
      title: 'Colour playground',
      category: 'DESIGN',
      description: 'Experiment with colour and see how it changes a design.',
      icon: Palette,
      type: 'colour'
    },
    {
      number: '02',
      title: 'Type in motion',
      category: 'TYPOGRAPHY',
      description: 'Change the text and explore a live typography preview.',
      icon: Type,
      type: 'type'
    },
    {
      number: '03',
      title: 'Motion study',
      category: 'INTERACTION',
      description: 'Explore a simple animation with a single interaction.',
      icon: Move,
      type: 'motion'
    }
  ];

  const filters = ['All', 'Design', 'Typography', 'Interaction'];

  const filteredExperiments = experiments.filter((experiment) =>
    activeFilter === 'All' ||
    experiment.category === activeFilter.toUpperCase()
  );

  function resetExperiments() {
    setAccentColor('#3157FF');
    setPreviewText('Ideas into interfaces.');
    setMotionActive(false);
    setActiveFilter('All');
  }

  return (
    <main className="developer-lab">

      {/* HERO */}
      <section className="lab-hero">
        <div className="lab-topline">
          <span>THE EXPERIMENTAL SPACE</span>
          <span>DESIGN MEETS DEVELOPMENT</span>
        </div>

        <div className="lab-hero-content">
          <div className="lab-hero-label">
            <FlaskConical size={17} />
            <span>WELCOME TO THE LAB</span>
          </div>

          <h1>
            Curiosity, <span>in action.</span>
          </h1>

          <p>
            A space for testing ideas, playing with interfaces
            and exploring the little details that make digital
            experiences interesting.
          </p>

          <Link to="/lab#experiments" className="lab-explore-link">
            EXPLORE EXPERIMENTS
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="lab-hero-decoration" aria-hidden="true">
          <span>IDEA</span>
          <span>+</span>
          <span>CODE</span>
          <span>=</span>
          <span>EXPERIMENT</span>
        </div>

        <div className="lab-hero-bottom">
          <span>THINK / TEST / REFINE</span>
          <span>AN OPEN WORKSPACE</span>
        </div>
      </section>

      {/* EXPERIMENTS */}
      <section className="lab-experiments" id="experiments">

        <div className="lab-section-heading">
          <div>
            <span>THE PLAYGROUND</span>
            <h2>Small experiments<span>.</span></h2>
          </div>

          <button
            type="button"
            className="lab-reset-button"
            onClick={resetExperiments}
          >
            <RotateCcw size={15} />
            RESET ALL
          </button>
        </div>

        {/* FILTERS */}
        <div className="lab-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* EXPERIMENT CARDS */}
        <div className="lab-grid">

          {filteredExperiments.map((experiment) => {
            const Icon = experiment.icon;

            return (
              <article className="lab-card" key={experiment.number}>

                <div className="lab-card-top">
                  <span>/ {experiment.number}</span>
                  <span>{experiment.category}</span>
                </div>

                <div className="lab-card-heading">
                  <div className="lab-card-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{experiment.title}</h3>
                    <p>{experiment.description}</p>
                  </div>
                </div>

                {/* COLOUR PLAYGROUND */}
                {experiment.type === 'colour' && (
                  <div className="lab-demo colour-demo">
                    <div
                      className="colour-preview"
                      style={{ backgroundColor: accentColor }}
                    >
                      <span>LIVE PREVIEW</span>
                      <strong>Make it yours.</strong>
                      <ArrowUpRight size={24} />
                    </div>

                    <label htmlFor="lab-colour-picker">
                      CHOOSE AN ACCENT COLOUR
                    </label>

                    <div className="colour-controls">
                      <input
                        id="lab-colour-picker"
                        type="color"
                        value={accentColor}
                        onChange={(event) =>
                          setAccentColor(event.target.value)
                        }
                      />

                      <span>{accentColor.toUpperCase()}</span>
                    </div>
                  </div>
                )}

                {/* TYPOGRAPHY PLAYGROUND */}
                {experiment.type === 'type' && (
                  <div className="lab-demo type-demo">
                    <div className="type-preview">
                      <span>YOUR LIVE PREVIEW</span>
                      <p>{previewText || 'Your text goes here.'}</p>
                    </div>

                    <label htmlFor="lab-type-input">
                      CHANGE THE TEXT
                    </label>

                    <input
                      id="lab-type-input"
                      type="text"
                      value={previewText}
                      maxLength={55}
                      onChange={(event) =>
                        setPreviewText(event.target.value)
                      }
                      placeholder="Type something..."
                    />

                    <span className="type-character-count">
                      {previewText.length} / 55 CHARACTERS
                    </span>
                  </div>
                )}

                {/* MOTION PLAYGROUND */}
                {experiment.type === 'motion' && (
                  <div className="lab-demo motion-demo">
                    <div className="motion-stage">
                      <div
                        className={`motion-object ${
                          motionActive ? 'motion-running' : ''
                        }`}
                      >
                        <Move size={27} />
                      </div>
                    </div>

                    <button
                      type="button"
                      className="motion-trigger"
                      onClick={() => setMotionActive(!motionActive)}
                    >
                      {motionActive ? 'STOP ANIMATION' : 'RUN ANIMATION'}
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                )}

                <div className="lab-card-footer">
                  <span>INTERACTIVE EXPERIMENT</span>
                  <span className="lab-live-indicator">
                    <span></span>
                    LIVE
                  </span>
                </div>

              </article>
            );
          })}

        </div>
      </section>

      {/* CLOSING */}
      <section className="lab-closing">
        <span>THE PHILOSOPHY</span>

        <h2>
          Not every idea needs to be a project.
          <span> Some just need to be explored.</span>
        </h2>

        <p>
          Experimentation is part of the process.
          Try something, learn from it, and make it better.
        </p>
      </section>

    </main>
  );
}

export default DeveloperLab;
