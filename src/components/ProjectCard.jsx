import ProjectArt from './ProjectArt.jsx';
import { useInView, ArrowUpRight, ext, reduceMotion } from './ui.jsx';

const fine = () => window.matchMedia('(pointer:fine)').matches && !reduceMotion();

/** Reveal-on-scroll + spotlight + 3D tilt that follows the pointer. */
export function useCardFx() {
  const [ref, inView] = useInView();
  const onPointerMove = (e) => {
    const c = ref.current;
    if (!c || !fine()) return;
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty('--mx', x + 'px');
    c.style.setProperty('--my', y + 'px');
    c.style.transform = `perspective(900px) rotateX(${(y / r.height - 0.5) * -6}deg) rotateY(${(x / r.width - 0.5) * 6}deg) translateY(-4px)`;
  };
  const onPointerLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  return { ref, onPointerMove, onPointerLeave, revealClass: `reveal${inView ? ' in' : ''}` };
}

function Badge({ text, live, amber }) {
  return <span className={`tag${live ? ' live' : ''}${amber ? ' amber' : ''}`}>{text}</span>;
}

export default function ProjectCard({ p, delay, hidden }) {
  const { revealClass, ...fx } = useCardFx();
  return (
    <article {...fx} className={`card proj ${revealClass}${delay ? ` d${delay}` : ''}${hidden ? ' hide' : ''}`}>
      <div className={`thumb${p.art ? ' art' : ''}`}>
        {p.image ? <img src={p.image} alt={`${p.title} app screenshot`} loading="lazy" /> : <ProjectArt type={p.art} />}
      </div>
      <div className="top"><span className="num">{p.num}</span><Badge {...p.badge} /></div>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <div className="stat">
        {p.stats.map(([v, l], i) => (
          <div key={l}><b className={i === 0 ? 'grad' : ''}>{v}</b><span>{l}</span></div>
        ))}
      </div>
      <div className="foot">
        <span className="model">{p.model}</span>
        {p.link
          ? <a className="arrow" href={p.link.href} {...ext}>{p.link.label} <ArrowUpRight /></a>
          : <span className="tag">{p.pill}</span>}
      </div>
    </article>
  );
}
