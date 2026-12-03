import { useEffect, useRef } from 'react';
import { reduceMotion } from './ui.jsx';

/** Animated, mouse-reactive neural-network background for the hero. */
export default function NeuralCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const hero = cv.parentElement;
    const reduce = reduceMotion();
    let W, H, nodes = [], raf = 0, visible = true;
    const mouse = { x: -1e4, y: -1e4 };
    const pulses = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (W * H) / 14000));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, h: Math.random(),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = 140;
      for (const p of nodes) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 160 && d > 0) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8; }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < L) {
            const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y), o = (1 - d / L) * 0.35;
            g.addColorStop(0, `rgba(34,211,238,${o})`);
            g.addColorStop(1, `rgba(167,139,250,${o})`);
            ctx.strokeStyle = g; ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (!reduce && Math.random() < 0.0006 && pulses.length < 24) pulses.push({ a, b, t: 0 });
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 200) {
          ctx.strokeStyle = `rgba(244,114,182,${(1 - md / 200) * 0.45})`; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (const p of nodes) {
        ctx.fillStyle = p.h > 0.5 ? 'rgba(34,211,238,.85)' : 'rgba(167,139,250,.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const s = pulses[i]; s.t += 0.02;
        if (s.t >= 1) { pulses.splice(i, 1); continue; }
        const x = s.a.x + (s.b.x - s.a.x) * s.t, y = s.a.y + (s.b.y - s.a.y) * s.t;
        ctx.fillStyle = '#fff'; ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    size();
    draw();
    const io = new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) { cancelAnimationFrame(raf); draw(); }
    });
    io.observe(cv);
    const onMove = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -1e4; };
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', size);
    };
  }, []);

  return <canvas id="net" ref={ref} />;
}
