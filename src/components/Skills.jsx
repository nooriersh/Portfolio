
import { useState } from 'react';
import {
  CodeXml,
  Palette,
  Braces,
  Coffee,
  GitBranch,
  Target,
  ArrowUpRight
} from 'lucide-react';

import '../styles/skills-page.css';

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Web Development',
    'Programming',
    'Developer Tools',
    'Core Skills'
  ];

  const skills = [
    {
      name: 'HTML',
      icon: CodeXml,
      category: 'Web Development',
      description: 'Creating structured and semantic web pages.',
      color: 'coral',
      number: '01',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML'
    },
    {
      name: 'CSS',
      icon: Palette,
      category: 'Web Development',
      description: 'Designing responsive and attractive interfaces.',
      color: 'violet',
      number: '02',
      link: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
    },
    {
      name: 'JavaScript',
      icon: Braces,
      category: 'Web Development',
      description: 'Adding interactivity and dynamic functionality.',
      color: 'yellow',
      number: '03',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'
    },
    {
      name: 'Java',
      icon: Coffee,
      category: 'Programming',
      description: 'Developing programming logic and applications.',
      color: 'coral',
      number: '04',
      link: 'https://dev.java/learn/'
    },
    {
      name: 'Git & GitHub',
      icon: GitBranch,
      category: 'Developer Tools',
      description: 'Managing code and collaborating on projects.',
      color: 'violet',
      number: '05',
      link: 'https://docs.github.com/en/get-started'
    },
    {
      name: 'Problem Solving',
      icon: Target,
      category: 'Core Skills',
      description: 'Developing logical thinking through coding.',
      color: 'yellow',
      number: '06',
      link: 'https://www.hackerrank.com/domains/algorithms'
    }
  ];

  const filteredSkills = skills.filter((skill) =>
    selectedCategory === 'All' ||
    skill.category === selectedCategory
  );

  return (
    <main className="skills-page">

      {/* INTRODUCTION */}
      <section className="skills-intro">
        <div className="skills-topline">
          <span>CAPABILITIES</span>
          <span>TOOLS OF MY TRADE</span>
        </div>

        <div className="skills-intro-content">
          <p className="skills-eyebrow">
            WHAT I'VE BEEN LEARNING
          </p>

          <h1>
            Skills &<span> technologies.</span>
          </h1>

          <p className="skills-intro-description">
            A growing collection of technologies, tools and
            problem-solving skills that I use to turn ideas
            into working projects.
          </p>
        </div>

        <div className="skills-intro-bottom">
          <span>
            CONTINUOUSLY LEARNING. CONSTANTLY BUILDING.
          </span>
          <span>06 SKILLS</span>
        </div>
      </section>

      {/* SKILLS EXPLORER */}
      <section className="skills-explorer">

        <div className="skills-section-heading">
          <div>
            <span className="skills-section-index">
              EXPLORE
            </span>

            <h2>
              My toolkit<span>.</span>
            </h2>
          </div>

          <p>SELECT A CATEGORY TO EXPLORE</p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="skills-filters">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`skill-filter-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              <span className="filter-number">
                0{index + 1}
              </span>

              {category}
            </button>
          ))}
        </div>

        {/* SKILL CARDS */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <a
                href={skill.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`skill-card skill-${skill.color}`}
                key={skill.name}
                style={{ '--card-index': index }}
                aria-label={`Learn more about ${skill.name} (opens in a new tab)`}
              >
                <div className="skill-card-top">
                  <span className="skill-number">
                    / {skill.number}
                  </span>

                  <ArrowUpRight
                    className="skill-card-arrow"
                    size={20}
                  />
                </div>

                <div className="skill-icon">
                  <Icon size={30} strokeWidth={1.4} />
                </div>

                <div className="skill-card-content">
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>

                <div className="skill-card-bottom">
                  <span>{skill.category}</span>
                  <span className="skill-card-indicator"></span>
                </div>
              </a>
            );
          })}
        </div>

        {/* RESULTS COUNT */}
        <div className="skills-results-count">
          SHOWING {filteredSkills.length} OF {skills.length} SKILLS
        </div>

      </section>

      {/* CLOSING SECTION */}
      <section className="skills-closing">
        <span>ALWAYS IN PROGRESS</span>

        <h2>
          The best skill is
          <span> the willingness to learn.</span>
        </h2>
      </section>

    </main>
  );
}

export default Skills;
