import { Link, useLocation } from 'react-router-dom';
import { FOOTER_COLUMNS, SITE_CONFIG } from '../data/site';
import { BrandLogo } from './Icons';

export default function Footer() {
  const location = useLocation();

  const handleHashClick = (to) => {
    const [, hashPart] = to.split('#');
    if (hashPart && location.pathname === '/' && location.hash === `#${hashPart}`) {
      document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="grid">
          <div>
            <Link className="logo" to="/">
              <BrandLogo dark size={26} />
              <span>
                <b>Clever</b>
                <i>Intent</i>
              </span>
            </Link>
            <p style={{ marginTop: 14, maxWidth: 330 }}>{SITE_CONFIG.tagline}</p>
          </div>

          <div>
            <h4>Industries</h4>
            <ul>
              {FOOTER_COLUMNS.industries.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.to}>
                  {item.to.startsWith('#') ? (
                    <a href={item.to}>{item.label}</a>
                  ) : (
                    <Link to={item.to} onClick={() => handleHashClick(item.to)}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Connect</h4>
            <ul>
              {FOOTER_COLUMNS.connect.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="base">{SITE_CONFIG.copyright}</p>
      </div>
    </footer>
  );
}
