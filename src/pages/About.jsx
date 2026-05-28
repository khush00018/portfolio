import { useRef } from 'react';
import useIntersection from '../hooks/useIntersection';
import CodeCanvas from '../components/CodeCanvas';
import { ABOUT_TAGS } from '../data';
import styles from './About.module.css';

export default function About({ theme }) {
  const ref = useRef(null);
  const visible = useIntersection(ref);

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="section-tag">About</div>
        <h2 className="section-title">Who am I?</h2>
      </div>

      <div className={styles.grid}>
        {/* Left — bio */}
        <div className={`reveal d1 ${visible ? 'visible' : ''}`}>
          {/* Code block bio */}
          <div className={styles.codeBio}>
            <div className={styles.dots}>
              <span /><span /><span />
            </div>
            <span className={styles.cm}>{'// khush_patel.js\n'}</span>
            <span className={styles.kw}>const </span>
            <span className={styles.fn}>developer</span>
            {' = {\n'}
            {'  '}<span className={styles.str}>name</span>{': '}
            <span className={styles.str}>"Khush Patel"</span>{',\n'}
            {'  '}<span className={styles.str}>role</span>{': '}
            <span className={styles.str}>"Frontend Developer"</span>{',\n'}
            {'  '}<span className={styles.str}>location</span>{': '}
            <span className={styles.str}>"Gujarat, India 🇮🇳"</span>{',\n'}
            {'  '}<span className={styles.str}>focus</span>{': ['}
            <span className={styles.str}>"React"</span>{', '}
            <span className={styles.str}>"UI/UX"</span>{', '}
            <span className={styles.str}>"Clean Code"</span>{']\n'}
            {'  '}<span className={styles.str}>available</span>{': '}
            <span className={styles.nv}>true</span>{',\n'}
            {'  '}<span className={styles.fn}>greet</span>
            {': () => '}
            <span className={styles.str}>"Let\'s build something awesome! 🚀"</span>
            {'\n};'}
          </div>

          <p className={styles.para}>
            Hey! I'm <strong>Khush Patel</strong>, a frontend developer from Gujarat, India.
            I specialise in building beautiful, responsive web apps using <strong>React</strong> and modern JavaScript.
          </p>
          <p className={styles.para}>
            I care deeply about <strong>user experience</strong> — every pixel, interaction and load time matters.
            I love collaborating with designers and backend devs to ship products people enjoy.
          </p>
          <p className={styles.para}>
            When I'm not coding, I'm exploring new tools, contributing to open source, or watching cricket. 🏏
          </p>

          <div className={styles.tags}>
            {ABOUT_TAGS.map((tag) => (
              <span className={styles.tag} key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Right — animated canvas */}
        <div className={`reveal d2 ${visible ? 'visible' : ''}`}>
          <CodeCanvas theme={theme} />
        </div>
      </div>
    </section>
  );
}
