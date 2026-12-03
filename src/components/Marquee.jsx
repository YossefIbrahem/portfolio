import { marquee } from '../data/content.js';

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee">
      <div className="track">
        {items.map((x, i) => <span key={i} aria-hidden={i >= marquee.length}>{x}</span>)}
      </div>
    </div>
  );
}
