import { useRef } from 'react';
import useIntersection from '../hooks/useIntersection';
import { SKILLS } from '../data';
import styles from './Skills.module.css';

function SkillBar({ label, pct, animate }) {
  return (
    <div className={styles.barWrap}>
      <div className={styles.barLabel}>
        <span>{label}</span><span>{pct}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={`${styles.barFill} ${animate ? styles.animate : ''}`}
          style={{ '--w': `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const visible = useIntersection(ref, 0.1);

  return (
    <section id="skills" ref={ref}>
      <div className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="section-tag">Skills</div>
        <h2 className="section-title">What I work with</h2>
      </div>

      <div className={styles.grid}>
        {SKILLS.map((skill, i) => (
          <div
            key={skill.name}
            className={`${styles.card} reveal d${i + 1} ${visible ? 'visible' : ''}`}
          >
            <div className={styles.icon}>{skill.icon}</div>
            <div className={styles.name}>{skill.name}</div>
            <div className={styles.items}>
              {skill.items.map((item) => (
                <span className={styles.item} key={item}>{item}</span>
              ))}
            </div>
            {skill.bars.map((bar) => (
              <SkillBar key={bar.label} label={bar.label} pct={bar.pct} animate={visible} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
