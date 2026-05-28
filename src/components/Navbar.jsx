import { useState } from 'react';
import useScrolled from '../hooks/useScrolled';
import { NAV_LINKS } from '../data';
import styles from './Navbar.module.css';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Navbar({ theme, toggleTheme }) {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        {/* Logo */}
        <div className={styles.logo} onClick={() => navigate('home')}>
          khush<span className={styles.dot}>·</span>dev
        </div>

        {/* Desktop links */}
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <span onClick={() => navigate(link)}>{link}</span>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className={styles.actions}>
          <button className={styles.themeBtn} onClick={toggleTheme}>
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <button className={styles.close} onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map((link) => (
          <div key={link} className={styles.drawerItem} onClick={() => navigate(link)}>
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </div>
        ))}
      </div>
    </>
  );
}
