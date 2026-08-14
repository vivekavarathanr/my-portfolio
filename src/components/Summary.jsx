import { profile } from '../data';
import useReveal from '../hooks/useReveal';

export default function Summary() {
  const ref = useReveal();
  return (
    <section id="summary">
      <div className="container reveal" ref={ref}>
        <div className="route-eyebrow">
          <span className="method-badge get">GET</span>
          <span>/summary</span>
        </div>
        <h2 className="section-title">Summary</h2>
        <p className="dim" style={{ fontSize: '17px', lineHeight: 1.8, maxWidth: '68ch' }}>
          {profile.summary}
        </p>
      </div>
    </section>
  );
}
