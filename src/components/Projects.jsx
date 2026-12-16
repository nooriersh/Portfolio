
import { useState, useEffect } from 'react';
import {
  Laptop,
  ListChecks,
  GraduationCap,
  Search,
  X,
  ArrowUpRight,
  CheckCircle2,
  Code2
} from 'lucide-react';

import { useTheme } from '../context/ThemeContext';
import '../styles/projects-page.css';

const projects = [
  {
    icon: Laptop,
    number: '01',
    title: 'Developer Portfolio',
    category: 'WEB DEVELOPMENT',
    description:
      'A modern and responsive developer portfolio website created using HTML, CSS and JavaScript.',
    details:
      'A personal portfolio website designed to showcase developer skills, academic background, projects, and achievements. It focuses on responsive design, smooth navigation, and a clean user experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    features: [
      'Responsive layout for desktop and mobile',
      'Multiple pages with React Router',
      'Light and dark theme support',
      'Projects and skills showcase',
      'Resume and certificate sections'
    ]
  },
  {
    icon: ListChecks,
    number: '02',
    title: 'To-Do List',
    category: 'WEB DEVELOPMENT',
    description:
      'A simple task management website that helps users organize and manage their daily tasks.',
    details:
      'A beginner-friendly task management project focused on helping users organize their daily activities through a simple interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Simple task management interface',
      'Clean and easy-to-use layout',
      'Organized task presentation'
    ]
  },
  {
    icon: GraduationCap,
    number: '03',
    title: 'Student Management System',
    category: 'JAVA DEVELOPMENT',
    description:
      'An academic project designed to manage student information using programming concepts.',
    details:
      'An academic programming project exploring how student information can be represented and managed using Java and object-oriented programming concepts.',
    technologies: ['Java', 'OOP'],
    features: [
      'Student information organization',
      'Object-oriented program structure',
      'Use of Java programming concepts'
    ]
  }
];

const technologies = [
  'All',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Java',
  'OOP'
];

function Projects() {
  const { projectView } = useTheme();
  const [search, setSearch] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter((project) => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      project.title.toLowerCase().includes(keyword) ||
      project.description.toLowerCase().includes(keyword) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(keyword)
      );

    const matchesTechnology =
      selectedTech === 'All' ||
      project.technologies.includes(selectedTech);

    return matchesSearch && matchesTechnology;
  });

  useEffect(() => {
    if (!selectedProject) return;

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [selectedProject]);

  return (
    <main className="project-showcase">

      {/* PAGE INTRO */}
      <section className="project-hero">
        <div className="project-hero-top">
          <span>SELECTED WORK</span>
          <span>IDEAS INTO INTERFACES</span>
        </div>

        <div className="project-hero-content">
          <p className="project-eyebrow">
            A COLLECTION OF THINGS I'VE BUILT
          </p>

          <h1>
            Selected <span>projects.</span>
          </h1>

          <p className="project-hero-description">
            A look at my experiments, academic work and
            development projects. Each one represents
            something new I've learned along the way.
          </p>
        </div>

        <div className="project-hero-bottom">
          <span>DESIGN / DEVELOPMENT / PROBLEM SOLVING</span>
          <span>03 PROJECTS</span>
        </div>
      </section>

      {/* PROJECT EXPLORER */}
      <section className="project-explorer">

        <div className="project-section-heading">
          <div>
            <span>THE COLLECTION</span>
            <h2>
              Things I've <span>made.</span>
            </h2>
          </div>

          <p>
            EXPLORE THE WORK
            <ArrowUpRight size={16} />
          </p>
        </div>

        {/* SEARCH */}
        <div className="project-controls">
          <div className="project-search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by project or technology..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search projects"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="project-search-clear"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <span className="project-total">
            {filteredProjects.length.toString().padStart(2, '0')}
            {' '}RESULTS
          </span>
        </div>

        {/* TECHNOLOGY FILTERS */}
        <div className="project-filters">
          <span className="project-filter-label">
            FILTER BY:
          </span>

          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`project-filter ${
                selectedTech === tech ? 'active' : ''
              }`}
              onClick={() => setSelectedTech(tech)}
              aria-pressed={selectedTech === tech}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className={`project-list ${projectView === 'list' ? 'is-list-view' : 'is-grid-view'}`} data-view={projectView}>

          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <article
                className="showcase-card"
                key={project.title}
                style={{ '--project-index': index }}
              >
                <div className="showcase-card-top">
                  <span className="showcase-number">
                    / {project.number}
                  </span>

                  <span className="showcase-category">
                    {project.category}
                  </span>
                </div>

                <div className="showcase-card-visual">
                  <div className="showcase-visual-grid"></div>

                  <div className="showcase-icon-wrap">
                    <Icon size={54} strokeWidth={1.1} />
                  </div>

                  <span className="showcase-visual-label">
                    PROJECT — {project.number}
                  </span>

                  <span className="showcase-visual-arrow">
                    <ArrowUpRight size={25} />
                  </span>
                </div>

                <div className="showcase-card-content">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="showcase-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="showcase-details-button"
                    onClick={() => setSelectedProject(project)}
                  >
                    EXPLORE PROJECT
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </article>
            );
          })}

        </div>

        {/* EMPTY SEARCH RESULT */}
        {filteredProjects.length === 0 && (
          <div className="project-empty">
            <Search size={28} />

            <h3>No projects found.</h3>

            <p>
              Try another search term or select a different technology.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedTech('All');
              }}
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        )}

      </section>

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div
          className="project-detail-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-detail-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-detail-top">
              <span>
                PROJECT / {selectedProject.number}
              </span>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="project-detail-close"
                autoFocus
              >
                <X size={22} />
              </button>
            </div>

            <div className="project-detail-icon">
              <selectedProject.icon
                size={35}
                strokeWidth={1.3}
              />
            </div>

            <p className="project-detail-category">
              {selectedProject.category}
            </p>

            <h2 id="project-detail-title">
              {selectedProject.title}
              <span>.</span>
            </h2>

            <p className="project-detail-description">
              {selectedProject.details}
            </p>

            <div className="project-detail-divider"></div>

            <div className="project-detail-features">
              <span className="project-detail-label">
                KEY FEATURES
              </span>

              <ul>
                {selectedProject.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={17} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-detail-divider"></div>

            <div className="project-detail-tech">
              <span className="project-detail-label">
                TECHNOLOGIES USED
              </span>

              <div className="showcase-technologies">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-detail-footer">
              <Code2 size={17} />
              <span>BUILT THROUGH LEARNING AND EXPERIMENTATION</span>
            </div>

          </div>
        </div>
      )}

      {/* CLOSING */}
      <section className="project-closing">
        <span>THE PROCESS NEVER STOPS</span>

        <h2>
          One project at a time.
          <span> Always improving.</span>
        </h2>
      </section>

    </main>
  );
}

export default Projects;
