
import { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Code2,
  Compass,
  Sparkles,
  Clock3
} from 'lucide-react';
import '../styles/now-page.css';

const focusAreas = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive interfaces and exploring React.',
    progress: 75,
    icon: Code2,
    category: 'BUILDING'
  },
  {
    number: '02',
    title: 'Java & Problem Solving',
    description: 'Strengthening programming fundamentals and logic.',
    progress: 65,
    icon: BookOpen,
    category: 'LEARNING'
  },
  {
    number: '03',
    title: 'Computer Science',
    description: 'Exploring core concepts and understanding how systems work.',
    progress: 55,
    icon: Activity,
    category: 'EXPLORING'
  }
];

function Now() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const formattedTime = currentTime.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <main className="now-page">
      <section className="now-hero">
        <div className="now-hero-top">
          <span className="now-eyebrow">
            <Activity size={15} />
            CURRENT STATUS / LIVE SNAPSHOT
          </span>

          <span className="now-live-indicator">
            <span />
            CURRENTLY ACTIVE
          </span>
        </div>

        <h1>
          What I'm
          <span> up to.</span>
        </h1>

        <p className="now-intro">
          A little snapshot of what I'm learning, building,
          and thinking about right now.
        </p>

        <div className="now-date">
          <Clock3 size={15} />
          <span>{formattedDate}</span>
          <span className="now-date-divider">/</span>
          <span>{formattedTime}</span>
        </div>
      </section>

      <section className="now-focus-section">
        <div className="now-section-heading">
          <div>
            <span className="now-section-label">RIGHT NOW</span>
            <h2>Current focus.</h2>
          </div>
          <p>
            A few areas receiving most of my attention.
          </p>
        </div>

        <div className="now-focus-list">
          {focusAreas.map((item) => {
            const Icon = item.icon;

            return (
              <article className="now-focus-item" key={item.number}>
                <span className="now-focus-number">{item.number}</span>

                <div className="now-focus-icon">
                  <Icon size={23} strokeWidth={1.6} />
                </div>

                <div className="now-focus-content">
                  <div className="now-focus-meta">
                    <span>{item.category}</span>
                    <span>{item.progress}%</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div
                    className="now-progress-track"
                    role="progressbar"
                    aria-label={`${item.title} progress`}
                    aria-valuenow={item.progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <span
                      style={{ '--progress': `${item.progress}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="now-secondary-grid">
        <article className="now-secondary-card now-building-card">
          <span className="now-section-label">MAKING</span>
          <div className="now-card-icon">
            <Code2 size={22} />
          </div>
          <h2>Building things that work.</h2>
          <p>
            Working on frontend projects, experimenting with
            layouts, and learning through hands-on development.
          </p>
          <span className="now-card-tag">PROJECT DEVELOPMENT</span>
        </article>

        <article className="now-secondary-card now-learning-card">
          <span className="now-section-label">DISCOVERING</span>
          <div className="now-card-icon">
            <Compass size={22} />
          </div>
          <h2>Following curiosity.</h2>
          <p>
            Exploring new tools, improving problem-solving skills,
            and understanding the ideas behind the code.
          </p>
          <span className="now-card-tag">CONTINUOUS LEARNING</span>
        </article>
      </section>

      <section className="now-quote-section">
        <Sparkles size={22} />
        <p>
          "The best way to learn is to make something."
        </p>
        <span>A WORK IN PROGRESS — ALWAYS.</span>
      </section>

      <footer className="now-footer">
        <span>LAST REFRESHED</span>
        <span>{formattedDate} · {formattedTime}</span>
      </footer>
    </main>
  );
}

export default Now;
