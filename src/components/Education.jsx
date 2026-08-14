import { education } from '../data';
import useReveal from '../hooks/useReveal';

export default function Education() {
  const ref = useReveal();
  return (
    <section id="education">
      <div className="container reveal" ref={ref}>
        <div className="route-eyebrow">
          <span className="method-badge get">GET</span>
          <span>/education</span>
        </div>
        <h2 className="section-title">Education</h2>
        {education.map((e) => (
          <div key={e.school} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 20px', borderTop: '1px solid var(--border-soft)', paddingTop: '20px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600 }}>{e.degree}</div>
              <div className="dim" style={{ marginTop: '4px', fontSize: '14.5px' }}>{e.school}</div>
            </div>
            <div className="mono" style={{ fontSize: '13px', color: 'var(--accent)', whiteSpace: 'nowrap' }}>{e.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
