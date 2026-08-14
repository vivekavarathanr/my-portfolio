import { profile } from '../data';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-kicker">
            <span className="dot" aria-hidden="true" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.title} · 3.6 yrs experience</p>
          <p className="hero-summary">
            I design and ship RESTful APIs and backend systems on .NET Core —
            from schema to Azure deployment.
          </p>
          <div className="hero-links">
            <a className="hero-link primary" href="#contact">Get in touch</a>
            <a className="hero-link" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="hero-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="client-panel" aria-hidden="true">
          <div className="client-panel-bar">
            <span className="cdot" />
            <span className="cdot" />
            <span className="cdot" />
          </div>
          <div className="client-request">
            <span className="method-badge get">GET</span>
            <span className="path">/viveka-varathan HTTP/1.1</span>
          </div>
          <div className="client-body">
            <div className="client-status">
              <span className="code">200 OK</span>
              <span className="lat">· 4ms</span>
            </div>
            <div>
              <span className="json-punc">{'{'}</span>
              <br />
              &nbsp;&nbsp;<span className="json-key">"role"</span>
              <span className="json-punc">: </span>
              <span className="json-string">"Backend .NET Core Developer"</span>
              <span className="json-punc">,</span>
              <br />
              &nbsp;&nbsp;<span className="json-key">"stack"</span>
              <span className="json-punc">: [</span>
              <span className="json-string">"C#"</span>
              <span className="json-punc">, </span>
              <span className="json-string">"ASP.NET Core"</span>
              <span className="json-punc">, </span>
              <span className="json-string">"Azure"</span>
              <span className="json-punc">],</span>
              <br />
              &nbsp;&nbsp;<span className="json-key">"experience_years"</span>
              <span className="json-punc">: </span>
              <span className="json-string">3.6</span>
              <span className="json-punc">,</span>
              <br />
              &nbsp;&nbsp;<span className="json-key">"status"</span>
              <span className="json-punc">: </span>
              <span className="json-string">"open_to_work"</span>
              <br />
              <span className="json-punc">{'}'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
