import { useRef, useState } from 'react';
import useIntersection from '../hooks/useIntersection';
import { CONTACT_LINKS } from '../data';
import styles from './Contact.module.css';

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Enter a valid email';
    if (values.message.trim().length < 10) e.message = 'At least 10 characters please';
    return e;
  };

  const handleChange = ({ target: { name, value } }) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.success}>
        ✓ Message sent! I'll reply to khushpatel0514@gmail.com soon.
      </div>
    );
  }

  const fields = [
    { name: 'name',    label: 'Your Name',     type: 'input',    placeholder: 'khush' },
    { name: 'email',   label: 'Email Address', type: 'input',    placeholder: 'khush0514@example.com' },
    { name: 'message', label: 'Message',       type: 'textarea', placeholder: 'Tell me about your project...' },
  ];

  return (
    <div className={styles.form}>
      {fields.map(({ name, label, type, placeholder }) => (
        <div className={styles.field} key={name}>
          <label className={styles.label}>{label}</label>
          {type === 'input' ? (
            <input
              className={`${styles.input} ${errors[name] ? styles.error : ''}`}
              name={name} value={values[name]}
              onChange={handleChange} placeholder={placeholder}
            />
          ) : (
            <textarea
              className={`${styles.textarea} ${errors[name] ? styles.error : ''}`}
              name={name} value={values[name]}
              onChange={handleChange} placeholder={placeholder}
            />
          )}
          {errors[name] && <span className={styles.errMsg}>{errors[name]}</span>}
        </div>
      ))}
      <button className="btn-primary" onClick={handleSubmit} style={{ alignSelf: 'flex-start' }}>
        Send Message →
      </button>
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const visible = useIntersection(ref);

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="section-tag">Contact</div>
        <h2 className="section-title">Let's work together</h2>
      </div>

      <div className={styles.grid}>
        {/* Info */}
        <div className={`reveal d1 ${visible ? 'visible' : ''}`}>
          <h3 className={styles.heading}>Open to opportunities</h3>
          <p className={styles.para}>
            Whether you need a frontend developer, want to collaborate on a project,
            or just want to say hi — feel free to reach out!
          </p>
          <div className={styles.links}>
            {CONTACT_LINKS.map(({ icon, label, href }) => (
              <a className={styles.link} href={href} key={label} target="_blank" rel="noreferrer">
                <span>{icon}</span>{label}
              </a>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className={`reveal d2 ${visible ? 'visible' : ''}`}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
