
import { useState } from 'react';
import {
  GitCommitHorizontal,
  Plus,
  Minus,
  Sparkles
} from 'lucide-react';
import '../styles/changelog.css';

const updates = [
  {
    version: 'V1.4',
    date: 'December 2026',
    title: 'A new digital identity',
    category: 'DESIGN',
    color: 'blue',
    description:
      'A complete visual redesign focused on editorial layouts, typography and meaningful interactions.',
    changes: [
      'Introduced a new design system and colour palette.',
      'Redesigned the homepage and navigation.',
      'Added interactive animations and transitions.',
      'Improved responsive layouts.'
    ]
  },
  {
    version: 'V1.3',
    date: 'November 2026',
    title: 'Expanding the experience',
    category: 'FEATURES',
    color: 'coral',
    description:
      'New ways to explore the portfolio beyond traditional project and skills sections.',
    changes: [
      'Introduced the Developer Lab.',
      'Added an interactive simulated terminal.',
      'Created a Now page for current activities.'
    ]
  },
  {
    version: 'V1.2',
    date: 'October 2026',
    title: 'Project improvements',
    category: 'DEVELOPMENT',
    color: 'yellow',
    description:
      'Improved the way projects and technical skills are presented.',
    changes: [
      'Added project filtering and search.',
      'Improved project detail presentation.',
      'Added links to learning resources.'
    ]
  },
  {
    version: 'V1.1',
    date: 'September 2026',
    title: 'Structure and foundations',
    category: 'DEVELOPMENT',
    color: 'violet',
    description:
      'Established the main sections and core functionality of the portfolio.',
    changes: [
      'Organised the main portfolio pages.',
      'Established shared navigation.',
      'Added theme and appearance settings.'
    ]
  },
  {
    version: 'V1.0',
    date: 'Initial release',
    title: 'The beginning',
    category: 'MILESTONE',
    color: 'blue',
    description:
      'The first version of the personal developer portfolio.',
    changes: [
      'Created the initial React application.',
      'Introduced the first portfolio sections.',
      'Established the initial project structure.'
    ]
  }
];

function Changelog() {
  const [expanded, setExpanded] = useState(['V1.4']);
  const [filter, setFilter] = useState('ALL');

  const categories = [
    'ALL',
    'DESIGN',
    'FEATURES',
    'DEVELOPMENT',
    'MILESTONE'
  ];

  const filteredUpdates =
    filter === 'ALL'
      ? updates
      : updates.filter((item) => item.category === filter);

  function toggleUpdate(version) {
    setExpanded((previous) =>
      previous.includes(version)
        ? previous.filter((item) => item !== version)
        : [...previous, version]
    );
  }

  return (
    <main className="changelog-page">
      <section className="changelog-hero">
        <span className="changelog-eyebrow">
          <GitCommitHorizontal size={16} />
          VERSION HISTORY / DEVELOPMENT LOG
        </span>

        <h1>
          Always
          <span> evolving.</span>
        </h1>

        <p>
          A record of ideas, improvements, experiments and
          milestones behind this portfolio.
        </p>

        <div className="changelog-summary">
          <div>
            <strong>{updates.length}</strong>
            <span>RELEASES</span>
          </div>
          <div>
            <strong>2026</strong>
            <span>YEAR</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>IDEAS AHEAD</span>
          </div>
        </div>
      </section>

      <section className="changelog-content">
        <div className="changelog-section-heading">
          <div>
            <span className="changelog-label">THE ARCHIVE</span>
            <h2>What changed.</h2>
          </div>

          <p>Small improvements. Bigger ideas. Continuous progress.</p>
        </div>

        <div className="changelog-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={filter === category ? 'active' : ''}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="changelog-timeline">
          {filteredUpdates.map((update) => {
            const isExpanded = expanded.includes(update.version);

            return (
              <article
                className={`changelog-entry ${update.color}`}
                key={update.version}
              >
                <div className="changelog-marker">
                  <span />
                </div>

                <div className="changelog-entry-content">
                  <div className="changelog-entry-top">
                    <span className="changelog-version">
                      {update.version}
                    </span>
                    <span className="changelog-date">
                      {update.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="changelog-entry-toggle"
                    onClick={() => toggleUpdate(update.version)}
                    aria-expanded={isExpanded}
                  >
                    <div>
                      <span className="changelog-category">
                        {update.category}
                      </span>
                      <h3>{update.title}</h3>
                    </div>

                    <span className="changelog-expand-icon">
                      {isExpanded ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>
                  </button>

                  <p className="changelog-description">
                    {update.description}
                  </p>

                  {isExpanded && (
                    <div className="changelog-details">
                      <span>WHAT'S INCLUDED</span>
                      <ul>
                        {update.changes.map((change) => (
                          <li key={change}>{change}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="changelog-ending">
        <Sparkles size={25} />
        <h2>More updates are on the way.</h2>
        <p>
          This portfolio is a work in progress, just like the
          developer behind it.
        </p>
        <span>END OF LOG — NOT THE END OF THE JOURNEY.</span>
      </section>
    </main>
  );
}

export default Changelog;
