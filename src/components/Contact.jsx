import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight
} from 'lucide-react';

import '../styles/contact-page.css';

function Contact() {
  const contactEmail = 'aanyasharma7306@gmail.com';
  const gmailBaseUrl = 'https://mail.google.com/mail/?view=cm&fs=1';
  const gmailDirectUrl = `${gmailBaseUrl}&to=${encodeURIComponent(contactEmail)}`;

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject =
      formData.get('subject').trim() || 'Portfolio Inquiry';
    const message = formData.get('message').trim();

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `${message}`;

    const gmailUrl =
      `${gmailBaseUrl}` +
      `&to=${encodeURIComponent(contactEmail)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const openedWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!openedWindow) {
      window.location.href = gmailUrl;
    }
  }

  return (
    <main className="contact-page">
      {/* PAGE HERO */}
      <section className="contact-intro">
        <div className="contact-topline">
          <span>CONTACT</span>
          <span>OPEN TO OPPORTUNITIES</span>
        </div>

        <div className="contact-intro-content">
          <p className="contact-eyebrow">LET'S START A CONVERSATION</p>

          <h1>
            Say hello<span>.</span>
          </h1>

          <p className="contact-intro-description">
            Have a project, opportunity or question in mind? Feel free to reach
            out directly or send a quick message below.
          </p>
        </div>
      </section>

      {/* MINIMAL CONTACT GRID */}
      <section className="contact-main">
        <div className="contact-grid">
          {/* LEFT: DIRECT CHANNELS */}
          <div className="contact-channels">
            <span className="contact-section-index">DIRECT CHANNELS</span>
            <p className="contact-channels-lead">
              Available by email and phone. Messages are read personally.
            </p>

            <div className="contact-item-list">
              <a
                href={gmailDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
                aria-label={`Email ${contactEmail} via Gmail`}
              >
                <span className="contact-item-icon">
                  <Mail size={18} strokeWidth={1.6} />
                </span>

                <div className="contact-item-copy">
                  <span className="contact-item-label">EMAIL</span>
                  <p>{contactEmail}</p>
                </div>

                <ArrowUpRight className="contact-item-arrow" size={17} />
              </a>

              <a
                href="tel:+919999888800"
                className="contact-item"
                aria-label="Call +91 9999888800"
              >
                <span className="contact-item-icon">
                  <Phone size={18} strokeWidth={1.6} />
                </span>

                <div className="contact-item-copy">
                  <span className="contact-item-label">PHONE</span>
                  <p>+91 9999888800</p>
                </div>

                <ArrowUpRight className="contact-item-arrow" size={17} />
              </a>

              <div className="contact-item is-static">
                <span className="contact-item-icon">
                  <MapPin size={18} strokeWidth={1.6} />
                </span>

                <div className="contact-item-copy">
                  <span className="contact-item-label">LOCATION</span>
                  <p>India</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: MINIMAL FORM */}
          <div className="contact-form-wrapper">
            <span className="contact-section-index">SEND A MESSAGE</span>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message..."
                  rows={4}
                  required
                />
              </div>

              <div className="contact-form-footer">
                <button type="submit" className="contact-btn">
                  <span>Send Message</span>
                  <Send size={15} strokeWidth={1.7} />
                </button>

                <p className="contact-form-note">
                  Opens Gmail compose in a new tab.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="contact-closing">
        <span>YOUR MESSAGE MATTERS</span>
        <h2>
          I'd love to <span>hear from you.</span>
        </h2>
      </section>
    </main>
  );
}

export default Contact;
