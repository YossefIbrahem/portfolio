import { skills } from '../data/content.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead eyebrow="Toolkit">
          The tools I <span className="grad">reach for</span>.
        </SectionHead>
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i} className="card sk">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={s.icon} /></svg></div>
              <h4>{s.title}</h4>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
