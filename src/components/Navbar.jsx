import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/site';
import { BrandLogo, MenuIcon } from './Icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleClose = () => setMenuOpen(false);

  const handleHashLinkClick = (to) => {
    handleClose();
    const [, hashPart] = to.split('#');
    if (hashPart && location.pathname === '/' && location.hash === `#${hashPart}`) {
      document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`top${menuOpen ? ' open' : ''}${scrolled ? ' scrolled' : ''}`}>
      <div className="in">
        <Link className="logo" to="/" aria-label="CleverIntent home" onClick={handleClose}>
          <BrandLogo size={26} />
          <span>
            <b>Clever</b>
            <i>Intent</i>
          </span>
        </Link>

        <nav className="links" id="menu" aria-label="Main">
          {NAV_ITEMS.map((item) =>
            item.type === 'route' ? (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link"
                onClick={handleClose}
                aria-current={location.pathname === item.to ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                onClick={() => handleHashLinkClick(item.to)}
              >
                {item.label}
              </Link>
            )
          )}
          <a href="#demo" className="m-only" onClick={handleClose}>
            Book a demo
          </a>
        </nav>

        <a className="btn primary nav-cta" href="#demo">
          Book a demo
        </a>

        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          Menu
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
