import { useRef } from 'react';
import useIntersection from '../hooks/useIntersection';
import { PROJECTS } from '../data';
import styles from './Projects.module.css';

export default function Projects() {
  const ref = useRef(null);
  const visible = useIntersection(ref, 0.05);

  return (
    <section id="projects" className={styles.projects} ref={ref}>
      <div className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="section-tag">Work</div>
        <h2 className="section-title">Selected projects</h2>
      </div>

      <div className={styles.grid}>
        {PROJECTS.map((project, i) => (
          <div
            key={project.name}
            className={`${styles.card} reveal ${visible ? 'visible' : ''}`}
            style={{ transitionDelay: `${0.05 + (i % 2) * 0.1}s` }}
          >
            {/* Thumbnail */}
            <div className={styles.thumb}>
              <div className={styles.thumbBg} style={{ background: project.gradient }} />
              <span className={styles.emoji}>{project.emoji}</span>
              <div className={styles.overlay}>
                <a href={project.demo} className={`${styles.btn} ${styles.btnPrimary}`} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
                <a href={project.code} className={`${styles.btn} ${styles.btnSecondary}`} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>

            {/* Body */}
            <div className={styles.body}>
              <div className={styles.meta}>
                <div className={styles.name}>{project.name}</div>
                <div className={styles.year}>{project.year}</div>
              </div>
              <p className={styles.desc}>{project.description}</p>
              <div className={styles.stack}>
                {project.stack.map((tech) => (
                  <span className={styles.badge} key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
