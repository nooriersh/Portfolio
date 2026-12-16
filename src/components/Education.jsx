
import {
  GraduationCap,
  BookOpen,
  School
} from 'lucide-react';
import '../styles/education-page.css';

function Education() {
  const education = [
    {
      number: '01',
      year: '2024 — PRESENT',
      title: 'B.Tech in Computer Science',
      subtitle: 'Computer Science & Engineering',
      description:
        'Currently pursuing Bachelor of Technology in Computer Science and Engineering with a focus on programming, web development and software technologies.',
      icon: GraduationCap,
      current: true
    },
    {
      number: '02',
      year: 'HIGHER SECONDARY',
      title: '12th Grade',
      subtitle: 'Senior Secondary Education',
      description:
        'Completed higher secondary education with a focus on developing a strong academic and logical foundation.',
      icon: BookOpen
    },
    {
      number: '03',
      year: 'SECONDARY SCHOOL',
      title: '10th Grade',
      subtitle: 'Secondary Education',
      description:
        'Completed secondary education and developed an interest in technology and computer science.',
      icon: School
    }
  ];

  return (
    <main className="editorial-education">

      <div className="education-topline">
        <span>BACKGROUND</span>
        <span>ACADEMIC HISTORY</span>
      </div>

      <div className="education-intro">
        <div>
          <p className="education-eyebrow">
            THE FOUNDATION
          </p>

          <h1>
            <span className="education-line">My</span>
            <span className="education-line education-accent">education.</span>
          </h1>
        </div>

        <p className="education-intro-text">
          Every stage of learning contributes to
          the person and developer I am becoming.
          Here's a look at my academic journey.
        </p>
      </div>

      <div className="education-timeline-heading">
        <span>INDEX / 03 ENTRIES</span>
        <span>CHRONOLOGICAL OVERVIEW</span>
      </div>

      <div className="editorial-education-list">

        {education.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              className={`editorial-education-item ${
                item.current ? 'current-education' : ''
              }`}
              key={item.number}
              style={{ '--edu-index': index }}
            >

              <div className="education-item-index">
                {item.number}
              </div>

              <div className="education-item-main">

                <div className="education-item-meta">
                  <span>{item.year}</span>

                  {item.current && (
                    <span className="education-current-label">
                      CURRENT
                    </span>
                  )}
                </div>

                <h2>{item.title}</h2>

                <h3>{item.subtitle}</h3>

                <p>{item.description}</p>

              </div>

              <div className="education-item-icon">
                <Icon size={30} strokeWidth={1.2} />
              </div>

              <span className="education-item-arrow">↗</span>

            </article>
          );
        })}

      </div>

      <div className="education-bottomline">
        <span>END OF OVERVIEW</span>
        <span>LEARNING IS AN ONGOING PROCESS.</span>
      </div>

    </main>
  );
}

export default Education;
