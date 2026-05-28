import { HERO_STATS } from '../data';
import styles from './Hero.module.css';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.nebula} />
      <div className={styles.dots} />

      <div className={styles.content}>
        <div className={styles.pill}>
          <span className={styles.pulse} />
          Available for Freelance &amp; Full-time · 2026
        </div>

        <h1 className={styles.title}>
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '0.08s' }}>Khush</span>
          </span>
          <span className={styles.line}>
            <span className={`${styles.lineInner} ${styles.grad}`} style={{ '--d': '0.18s' }}>Patel</span>
          </span>
          <span className={styles.line}>
            <span className={styles.lineInner} style={{ '--d': '0.28s', fontSize: 'clamp(1.2rem, 3vw, 2.5rem)', fontWeight: 400, color: 'var(--muted)' }}>
              Frontend Developer
            </span>
          </span>
        </h1>

        <p className={styles.sub}>
          I build fast, modern web apps with clean code and pixel-perfect design.
          Passionate about React, great UX, and turning complex problems into simple interfaces.
        </p>

        <div className={styles.cta}>
          <button className="btn-primary" onClick={() => scrollTo('projects')}>
            View Projects
          </button>
          <button className="btn-secondary" onClick={() => scrollTo('contact')}>
            Hire Me
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        {HERO_STATS.map(({ num, label }) => (
          <div className={styles.stat} key={label}>
            <span className={styles.statNum}>{num}</span>
            <span className={styles.statLabel}>{label}</span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className={styles.scroll}>
        scroll down <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
