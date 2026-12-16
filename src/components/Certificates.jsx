import { useEffect, useState } from 'react';
import {
  Award,
  CodeXml,
  Coffee,
  Palette,
  Download,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  FileText
} from 'lucide-react';
import '../styles/certificates-page.css';

const baseUrl = import.meta.env.BASE_URL;

const certificates = [
  {
    id: '01',
    credentialId: 'AS-2026-01',
    title: 'Web Development',
    category: 'DEVELOPMENT',
    description: 'HTML, CSS and JavaScript Fundamentals',
    details:
      'Demonstrates foundational competence in structuring semantic web pages, styling responsive interfaces, and implementing interactive browser logic.',
    skills: ['Semantic HTML5', 'Responsive CSS3', 'Modern JavaScript'],
    file: `${baseUrl}certificates/web-development.pdf`,
    downloadName: 'Aanya_Sharma_Web_Development_Certificate.pdf',
    issuer: 'Aanya Sharma Portfolio',
    year: '2026',
    status: 'PORTFOLIO SAMPLE',
    tone: 'teal',
    icon: CodeXml
  },
  {
    id: '02',
    credentialId: 'AS-2026-02',
    title: 'Java Programming',
    category: 'PROGRAMMING',
    description: 'Core Java and Object-Oriented Programming',
    details:
      'Demonstrates foundational competence in object-oriented design, classes, inheritance, encapsulation, and structured problem solving using Java.',
    skills: ['Core Java Syntax', 'OOP Principles', 'Algorithmic Logic'],
    file: `${baseUrl}certificates/java-programming.pdf`,
    downloadName: 'Aanya_Sharma_Java_Programming_Certificate.pdf',
    issuer: 'Aanya Sharma Portfolio',
    year: '2026',
    status: 'PORTFOLIO SAMPLE',
    tone: 'coral',
    icon: Coffee
  },
  {
    id: '03',
    credentialId: 'AS-2026-03',
    title: 'UI/UX Design',
    category: 'DESIGN',
    description: 'User Research, Wireframing and Interface Design',
    details:
      'Demonstrates foundational competence in user-centered layout planning, visual hierarchy, wireframing flows, and accessible interface design.',
    skills: ['User Research', 'Wireframing', 'Accessible Interface Design'],
    file: `${baseUrl}certificates/ui-ux-design.pdf`,
    downloadName: 'Aanya_Sharma_UI_UX_Design_Certificate.pdf',
    issuer: 'Aanya Sharma Portfolio',
    year: '2026',
    status: 'PORTFOLIO SAMPLE',
    tone: 'violet',
    icon: Palette
  }
];

const categories = ['All', 'Development', 'Programming', 'Design'];

function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const filteredCertificates = certificates.filter(
    (certificate) =>
      selectedCategory === 'All' ||
      certificate.category === selectedCategory.toUpperCase()
  );

  useEffect(() => {
    if (!selectedCertificate) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedCertificate(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertificate]);

  return (
    <main className="certificates-page">
      {/* PAGE HERO */}
      <section className="certificates-hero">
        <div className="certificates-topline">
          <span>ACHIEVEMENTS</span>
          <span>CREDENTIALS & MILESTONES</span>
        </div>

        <div className="certificates-hero-content">
          <p className="certificates-eyebrow">LEARNING & DEVELOPMENT</p>

          <h1>
            Selected <span>certificates.</span>
          </h1>

          <p className="certificates-hero-description">
            A showcase of learning, exploration and skills developed along
            the way — complete with previewable and downloadable PDF credentials.
          </p>
        </div>

        <div className="certificates-hero-bottom">
          <span>DEVELOPMENT / PROGRAMMING / DESIGN</span>
          <span>{String(certificates.length).padStart(2, '0')} CERTIFICATES</span>
        </div>
      </section>

      {/* CERTIFICATE COLLECTION */}
      <section className="certificates-explorer">
        <div className="certificates-section-heading">
          <div>
            <span className="certificates-section-index">
              THE CREDENTIALS
            </span>
            <h2>
              Verified <span>milestones.</span>
            </h2>
          </div>

          <p className="certificates-heading-note">
            <Award size={16} />
            <span>PREVIEW OR DOWNLOAD EACH PDF</span>
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="certificates-controls">
          <div className="certificates-filters" role="group" aria-label="Filter certificates by category">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`certificate-filter-btn ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                <span className="certificate-filter-num">
                  0{index + 1}
                </span>
                {category}
              </button>
            ))}
          </div>

          <span className="certificates-results-count">
            {String(filteredCertificates.length).padStart(2, '0')} RESULTS
          </span>
        </div>

        {/* CERTIFICATE CARDS */}
        <div className="certificates-grid">
          {filteredCertificates.map((certificate, index) => {
            const Icon = certificate.icon;

            return (
              <article
                key={certificate.id}
                className={`certificate-card certificate-${certificate.tone}`}
                style={{ '--card-index': index }}
              >
                <div className="certificate-card-top">
                  <span className="certificate-card-index">
                    / {certificate.id}
                  </span>

                  <span className="certificate-category">
                    {certificate.category}
                  </span>
                </div>

                <div className="certificate-card-visual">
                  <div className="certificate-card-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>

                  <div className="certificate-card-badges">
                    <span className="certificate-status-badge">
                      {certificate.status}
                    </span>
                    <span className="certificate-year-badge">
                      {certificate.year}
                    </span>
                  </div>
                </div>

                <div className="certificate-card-content">
                  <h3>{certificate.title}</h3>
                  <p className="certificate-subtitle">{certificate.description}</p>
                  <p className="certificate-summary">{certificate.details}</p>

                  <div className="certificate-skills">
                    {certificate.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="certificate-card-meta">
                  <span>
                    <FileText size={14} />
                    {certificate.credentialId}
                  </span>
                  <span>PDF DOCUMENT</span>
                </div>

                <div className="certificate-card-actions">
                  <button
                    type="button"
                    className="certificate-preview-btn"
                    onClick={() => setSelectedCertificate(certificate)}
                  >
                    <Eye size={15} />
                    <span>Preview</span>
                  </button>

                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link-btn"
                    aria-label={`Open ${certificate.title} PDF in a new tab`}
                  >
                    <span>Open PDF</span>
                    <ExternalLink size={14} />
                  </a>

                  <a
                    href={certificate.file}
                    download={certificate.downloadName}
                    className="certificate-download-btn"
                    aria-label={`Download ${certificate.title} certificate PDF`}
                    title="Download PDF"
                  >
                    <Download size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="certificates-explorer-bottom">
          <span>* Sample certificates created for portfolio demonstration purposes.</span>
          <span>PDF CREDENTIALS · {String(certificates.length).padStart(2, '0')} AVAILABLE</span>
        </div>
      </section>

      {/* CERTIFICATE PREVIEW MODAL */}
      {selectedCertificate && (
        <div
          className="certificate-modal show"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className={`certificate-modal-content certificate-${selectedCertificate.tone}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="certificate-modal-top">
              <span>
                CREDENTIAL / {selectedCertificate.credentialId}
              </span>

              <button
                type="button"
                className="close-certificate"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                autoFocus
              >
                <X size={18} />
              </button>
            </div>

            <div className="certificate-sheet">
              <div className="certificate-sheet-header">
                <span>PORTFOLIO SAMPLE / {selectedCertificate.category}</span>
                <span>YEAR: {selectedCertificate.year}</span>
              </div>

              <span className="certificate-sheet-badge">
                SAMPLE CERTIFICATE — PORTFOLIO DEMO
              </span>

              <div className="certificate-modal-icon">
                <Award size={32} strokeWidth={1.4} />
              </div>

              <p className="certificate-sheet-label">
                CERTIFICATE OF ACHIEVEMENT
              </p>

              <p className="certificate-sheet-intro">
                This sample credential is proudly presented to
              </p>

              <p className="certificate-sheet-recipient">Aanya Sharma</p>

              <p className="certificate-sheet-intro">
                for demonstrating dedication, practical understanding, and skills in
              </p>

              <h2 id="certificate-modal-title">
                {selectedCertificate.title}
              </h2>

              <p className="certificate-modal-description">
                {selectedCertificate.description}
              </p>

              <ul className="certificate-modal-skills">
                {selectedCertificate.skills.map((skill) => (
                  <li key={skill}>
                    <CheckCircle2 size={14} />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>

              <div className="certificate-modal-divider" />

              <div className="certificate-modal-footer">
                <span>ISSUER: {selectedCertificate.issuer}</span>
                <span>ID: {selectedCertificate.credentialId}</span>
                <span>{selectedCertificate.status}</span>
              </div>
            </div>

            <div className="certificate-modal-actions">
              <a
                href={selectedCertificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-modal-open"
              >
                <ExternalLink size={16} />
                <span>Open Full PDF</span>
              </a>

              <a
                href={selectedCertificate.file}
                download={selectedCertificate.downloadName}
                className="certificate-modal-download"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CLOSING BANNER */}
      <section className="certificates-closing">
        <span>CONTINUOUS GROWTH</span>
        <h2>
          Every milestone marks <span>a step forward.</span>
        </h2>
      </section>
    </main>
  );
}

export default Certificates;
