import './Nav.css';

const routes = [
  { id: 'summary', label: '/summary' },
  { id: 'skills', label: '/skills' },
  { id: 'experience', label: '/experience' },
  { id: 'education', label: '/education' },
  { id: 'contact', label: '/contact' },
];

export default function Nav({ active }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="dot" aria-hidden="true" />
          <span>viveka.dev</span>
        </div>
        <div className="nav-routes">
          {routes.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className={active === r.id ? 'active' : ''}
            >
              {r.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
