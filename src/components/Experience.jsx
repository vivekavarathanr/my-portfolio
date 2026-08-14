import { experience } from '../data';
import useReveal from '../hooks/useReveal';
import './Experience.css';

function ExpCard({ job }) {
  const ref = useReveal();
  return (
    <div className="exp-card reveal" ref={ref}>
      <div className="exp-head">
        <div className="exp-title">
          {job.role} <span className="exp-company">@ {job.company}</span>
        </div>
        <div className="exp-dates">
          {job.start} — {job.current ? <span className="current">Present</span> : job.end}
        </div>
      </div>

      {job.bullets && (
        <ul className="exp-bullets">
          {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      )}

      {job.projects && job.projects.map((p) => (
        <div className="exp-project" key={p.name}>
          <div className="exp-project-name">{p.name}</div>
          <ul className="exp-bullets">
            {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  const headRef = useReveal();
  return (
    <section id="experience">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <div className="route-eyebrow">
            <span className="method-badge get">GET</span>
            <span>/experience</span>
          </div>
          <h2 className="section-title">Experience</h2>
        </div>
        {experience.map((job) => <ExpCard job={job} key={job.company} />)}
      </div>
    </section>
  );
}
