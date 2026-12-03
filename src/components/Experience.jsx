import { experience } from '../data/content.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead eyebrow="Experience & education">
          Where I've been <span className="grad">building</span>.
        </SectionHead>
        <div className="timeline">
          {experience.map((x, i) => (
            <Reveal key={x.title} delay={i} className="card tl">
              <div className="when">{x.when}</div>
              <h3>{x.title}</h3>
              <div className="org">{x.org}</div>
              {x.text && <p>{x.text}</p>}
              {x.bullets && <ul>{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {x.chips && <div className="chips">{x.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
