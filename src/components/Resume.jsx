import {
  FileUser,
  Download,
  FileText,
  ArrowUpRight,
  GraduationCap,
  Code2,
  MapPin,
  Briefcase
} from 'lucide-react';

import '../styles/resume-page.css';

const highlights = [
  {
    label: 'EDUCATION',
    value: 'B.Tech in Computer Science (2024 — Present)',
    icon: GraduationCap
  },
  {
    label: 'CORE STACK',
    value: 'HTML, CSS, JavaScript, React & Java',
    icon: Code2
  },
  {
    label: 'FOCUS',
    value: 'Frontend Development & UI Design',
    icon: Briefcase
  },
  {
    label: 'LOCATION',
    value: 'India · Open to Opportunities',
    icon: MapPin
  }
];

function Resume() {
  const resumeUrl = `${import.meta.env.BASE_URL}Aanya_Sharma_Resume.pdf`;

  return (
    <main className="resume-page">
      {/* HERO */}
      <section className="resume-hero">
        <div className="resume-topline">
          <span>CAREER DOCUMENT</span>
          <span>PROFILE / EXPERIENCE / SKILLS</span>
        </div>

        <div className="resume-hero-content">
          <p className="resume-eyebrow">THE PROFESSIONAL PROFILE</p>

          <h1>
            A closer look at <span>my journey.</span>
          </h1>

          <p className="resume-hero-description">
            A concise document bringing together my education, technical skills,
            projects and certificates — everything you need to know about my work
            in one place.
          </p>
        </div>

        <div className="resume-hero-bottom">
          <span>EXPLORE MY BACKGROUND</span>
          <span>PDF / DOWNLOADABLE DOCUMENT</span>
        </div>
      </section>

      {/* RESUME DOCUMENT */}
      <section className="resume-explorer">
        <div className="resume-section-heading">
          <div>
            <span className="resume-section-label">THE DOCUMENT</span>
            <h2>
              My <span>resume.</span>
            </h2>
          </div>

          <p className="resume-section-description">
            A structured overview of my academic journey, capabilities and
            hands-on projects.
          </p>
        </div>

        <div className="resume-layout">
          <article className="resume-document">
            <div className="resume-document-top">
              <div className="resume-document-icon">
                <FileUser size={28} strokeWidth={1.5} />
              </div>

              <span className="resume-document-number">DOCUMENT / 001</span>
            </div>

            <div className="resume-document-content">
              <p className="resume-document-category">PROFESSIONAL PROFILE</p>

              <h3>Aanya Sharma</h3>

              <p className="resume-description">
                Computer Science student &amp; aspiring software developer
                focused on modern, responsive web interfaces and solid
                programming fundamentals.
              </p>
            </div>

            <div className="resume-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="resume-highlight-item" key={item.label}>
                    <span className="resume-highlight-icon">
                      <Icon size={16} strokeWidth={1.6} />
                    </span>
                    <div>
                      <span className="resume-highlight-label">
                        {item.label}
                      </span>
                      <p>{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="resume-details">
              <span>
                <FileText size={16} strokeWidth={1.5} />
                PDF DOCUMENT · 1 PAGE
              </span>

              <span>
                <Download size={16} strokeWidth={1.5} />
                READY FOR DOWNLOAD
              </span>
            </div>

            <div className="resume-actions">
              <a
                href={resumeUrl}
                download="Aanya_Sharma_Resume.pdf"
                className="resume-btn"
              >
                <Download size={16} strokeWidth={1.7} />
                <span>Download Resume</span>
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-preview-btn"
              >
                <span>Open Full PDF</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </a>
            </div>
          </article>
        </div>

        <div className="resume-explorer-bottom">
          <span>RESUME</span>
          <span>OPEN · READ · DOWNLOAD</span>
        </div>
      </section>

      {/* CLOSING */}
      <section className="resume-closing">
        <span>THE NEXT CHAPTER STARTS HERE</span>
        <h2>
          Always building. <span>Ready to contribute.</span>
        </h2>
      </section>
    </main>
  );
}

export default Resume;
