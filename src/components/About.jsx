
import {
  UserRound,
  Target,
  Lightbulb,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';

import '../styles/about-page.css';

function About() {
  const details = [
    {
      number: '01',
      title: 'MY GOAL',
      description: 'To become a skilled software developer.',
      icon: Target,
      color: 'coral'
    },
    {
      number: '02',
      title: 'MY INTERESTS',
      description: 'Web Development, Java & UI Design.',
      icon: Lightbulb,
      color: 'yellow'
    },
    {
      number: '03',
      title: 'MY APPROACH',
      description: 'Learn, build, improve and grow.',
      icon: TrendingUp,
      color: 'violet'
    }
  ];

  return (
    <main className="about-page">

      {/* PAGE INTRODUCTION */}

      <section className="about-intro">

        <div className="about-intro-top">
          <span>ABOUT</span>
          <span>GET TO KNOW ME</span>
        </div>

        <div className="about-intro-content">

          <p className="about-kicker">
            A LITTLE ABOUT MYSELF
          </p>

          <h1>
            More than
            <span> just code.</span>
          </h1>

          <p className="about-intro-description">
            I'm a Computer Science student interested in the
            intersection of technology, design and creative
            problem-solving.
          </p>

        </div>

        <div className="about-intro-bottom">
          <span>CURIOUS MIND. CREATIVE THINKING.</span>
          <ArrowUpRight size={19} />
        </div>

      </section>

      {/* ABOUT CONTENT */}

      <section className="about-main">

        <div className="about-story">

          <div className="about-section-label">
            <span>WHO AM I?</span>
          </div>

          <div className="about-story-content">

            <div className="about-story-icon">
              <UserRound size={25} strokeWidth={1.4} />
            </div>

            <h2>
              Learning by
              <span> building.</span>
            </h2>

            <p>
              I am a passionate Computer Science student who enjoys
              creating modern and user-friendly websites. I am
              interested in web development, programming and
              learning new technologies.
            </p>

            <p>
              I believe in learning by building real projects and
              continuously improving my technical and creative skills.
            </p>

          </div>

        </div>

        {/* PERSONAL DETAILS */}

        <div className="about-details">

          <div className="about-section-label">
            <span>WHAT DRIVES ME</span>
          </div>

          <div className="about-detail-list">

            {details.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-detail-item"
                  key={item.number}
                >

                  <span className="about-detail-number">
                    {item.number}
                  </span>

                  <div className={`about-detail-icon ${item.color}`}>
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div className="about-detail-text">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight
                    className="about-detail-arrow"
                    size={19}
                  />

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* CLOSING STATEMENT */}

      <section className="about-closing">
        <span>THE PROCESS MATTERS.</span>

        <h2>
          Always learning.
          <span> Always creating.</span>
        </h2>
      </section>

    </main>
  );
}

export default About;
