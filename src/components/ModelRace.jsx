import { modelRace } from '../data/content.js';
import { useInView } from './ui.jsx';

export default function ModelRace() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <div ref={ref} className={`card race reveal${inView ? ' in' : ''}`}>
      <div className="race-head">
        <div>
          <h4>13 models, one winner</h4>
          <p>5-fold cross-validated R² on log price. The marker shows training R², so a wide gap means overfitting.</p>
        </div>
        <div className="legend">
          <span><i style={{ background: 'var(--grad)' }} />CV R²</span>
          <span><i style={{ background: 'var(--amber)', width: 3 }} />Train R²</span>
        </div>
      </div>
      <div className="rows">
        {modelRace.map(([name, train, cv], i) => (
          <div key={name} className={`row${i === 0 ? ' best' : ''}`}>
            <span className="name">{i === 0 ? '🏆 ' : ''}{name}</span>
            <div className="track">
              <div className="fill" style={{ width: inView ? `${cv * 100}%` : 0, transitionDelay: `${i * 70}ms` }} />
              <div className="train" style={{ left: inView ? `calc(${train * 100}% - 1px)` : 0, transitionDelay: `1.2s, ${i * 70}ms` }} />
            </div>
            <span className="val">{cv.toFixed(3)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
