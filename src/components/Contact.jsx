import { profile } from '../data';
import useReveal from '../hooks/useReveal';
import { SiGmail } from 'react-icons/si';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const ref = useReveal();
  return (
    <>
      <section id="contact">
        <div className="container reveal" ref={ref}>
          <div className="route-eyebrow">
            <span className="method-badge post">POST</span>
            <span>/contact</span>
          </div>
          <h2 className="section-title">Let's talk</h2>
          <div className="contact-panel">
            <p className="dim" style={{ fontSize: '15.5px', maxWidth: '52ch', lineHeight: 1.7 }}>
              Open to backend and full-stack roles working with .NET Core,
              Azure, and API-driven systems. Reach out directly — no
              middleware required.
            </p>
            <div className="contact-links">
              <a className="contact-link" href={`mailto:${profile.email}`}>
                <SiGmail size={18} />
                <span className="lbl">{profile.email}</span>
              </a>
              <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
                <FaGithub size={18} />
                <span className="lbl">{profile.githubHandle}</span>
              </a>
              <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin size={18} />
                <span className="lbl">{profile.linkedinHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="footer-bottom">
        {profile.name} · built with React · status: <span style={{ color: 'var(--accent)' }}>200 OK</span>
      </div>
    </>
  );
}
