import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Khush Patel — Built with React ⚛️</span>
      <div className={styles.links}>
        <a href="https://github.com/khushpatel0514" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/khushpatel" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:khushpatel0514@gmail.com">Email</a>
        <a href="https://twitter.com/khushpatel_dev" target="_blank" rel="noreferrer">Twitter</a>
      </div>
    </footer>
  );
}
