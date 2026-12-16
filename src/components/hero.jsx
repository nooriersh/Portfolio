
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import aanyaPortrait from '../assets/aanya-portrait.jpg';
import '../styles/hero-clean.css';

function Hero() {
  const roles = [
    'FRONTEND DEVELOPER',
    'WEB DESIGNER',
    'JAVA PROGRAMMER',
    'CREATIVE DEVELOPER'
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="clean-hero">
      <div className="clean-hero-inner">

        {/* LEFT SIDE — INTRODUCTION */}
        <div className="clean-hero-content">

          <div className="clean-hero-status">
            <span className="status-dot"></span>
            BUILDING & LEARNING
          </div>

          <p className="clean-hero-eyebrow">
            HELLO, I'M AANYA
          </p>

          <h1 className="clean-hero-heading">
            <span className="heading-line">Aanya</span>
            <span className="heading-line heading-accent">Sharma.</span>
          </h1>

          {/* Animated role text */}
          <p className="clean-hero-role">
            CURRENTLY:
            <span
              key={roleIndex}
              className="role-changing"
              aria-live="polite"
              aria-atomic="true"
            >
              {roles[roleIndex]}
            </span>
          </p>

          <p className="clean-hero-description">
            I'm Aanya Sharma, a developer exploring the intersection
            of technology, design and creative problem-solving.
            I enjoy building thoughtful, responsive digital experiences.
          </p>

          <div className="clean-hero-actions">

            <Link
              to="/projects"
              className="clean-hero-primary"
            >
              EXPLORE MY WORK
              <span>↗</span>
            </Link>

            <Link
              to="/about"
              className="clean-hero-secondary"
            >
              MORE ABOUT ME
            </Link>

          </div>
        </div>

        {/* RIGHT SIDE — VISUAL IDENTITY */}
        <div className="clean-hero-visual">

          <div className="visual-topline">
            <span>SELECTED IDENTITY</span>
            <span>01 — 26</span>
          </div>

          <div className="visual-card">

            <span className="visual-card-index">
              PERSONAL PORTFOLIO
            </span>

            <div className="visual-card-media">
              <img
                src={aanyaPortrait}
                alt="Aanya Sharma"
                className="visual-card-photo"
              />
            </div>

            <span className="visual-card-caption">
              DESIGN / CODE / CREATE
            </span>

          </div>

          <div className="visual-bottomline">
            <span>CURIOUS BY NATURE.</span>
            <span>CREATING WITH PURPOSE.</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
