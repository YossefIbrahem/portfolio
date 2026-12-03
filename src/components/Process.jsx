import { processSteps } from '../data/content.js';
import { Reveal, SectionHead } from './ui.jsx';

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <SectionHead eyebrow="Process">
          The same workflow for every project. <span className="grad">No shortcuts.</span>
        </SectionHead>
        <div className="flow">
          {processSteps.map(([title, text, icon], i) => (
            <Reveal key={title} delay={Math.min(i, 4)} className="card step">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d={icon} /></svg></div>
              <h4>{title}</h4>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
