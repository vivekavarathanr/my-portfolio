import { skills } from '../data';
import useReveal from '../hooks/useReveal';
import './Skills.css';

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills">
      <div className="container reveal" ref={ref}>
        <div className="route-eyebrow">
          <span className="method-badge get">GET</span>
          <span>/skills</span>
        </div>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-cell" key={s.group}>
              <div className="skill-cell-label">{s.group}</div>
              <div className="skill-tags">
                {s.items.map((item) => (
                  <span className="skill-tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
