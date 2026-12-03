import { useEffect, useState } from 'react';
import NeuralCanvas from './NeuralCanvas.jsx';
import { profile, heroStats } from '../data/content.js';
import { useInView, reduceMotion, ArrowRight, GitHubIcon, ext } from './ui.jsx';

function Typed({ words }) {
  const [text, setText] = useState('');
  useEffect(() => {
    let wi = 0, ci = 0, del = false, timer;
    const tick = () => {
      const w = words[wi];
      setText(w.slice(0, ci));
      if (!del && ci === w.length) { del = true; timer = setTimeout(tick, 1800); return; }
      if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
      ci += del ? -1 : 1;
      timer = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);
  return <b>{text}</b>;
}

function Counter({ value, decimals = 0, suffix = '', format }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduceMotion()) { setV(value); return; }
    let raf; const t0 = performance.now(), dur = 1800;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      setV(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  const shown = format === 'k' ? (v / 1000).toFixed(1) + 'k' : v.toFixed(decimals) + suffix;
  return <b ref={ref}>{shown}</b>;
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <NeuralCanvas />
      <div className="wrap">
        <span className="pill"><span className="dot" />Open to work · Cairo, Egypt · Remote / Hybrid</span>
        <h1>
          <span className="line"><span>Youssef</span></span>
          <span className="line"><span className="grad">Ibrahem</span></span>
        </h1>
        <div className="role">&gt; <Typed words={profile.roles} /><span className="caret" /></div>
        <p className="lead">
          I turn messy, real-world data into <strong>models that ship</strong>: classical ML, deep-learning computer vision,
          and the full-stack and mobile apps that put them in people's hands. Co-Founder at <strong>Kexalo</strong>.
        </p>
        <div className="cta">
          <a href="#work" className="btn btn-primary">View my work <ArrowRight /></a>
          <a href={profile.github} {...ext} className="btn btn-ghost"><GitHubIcon />GitHub</a>
        </div>
        <div className="hero-stats">
          {heroStats.map((s) => (
            <div key={s.label}><Counter {...s} /><span>{s.label}</span></div>
          ))}
        </div>
      </div>
      <div className="scroll-hint" />
    </header>
  );
}
