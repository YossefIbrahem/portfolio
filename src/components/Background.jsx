import { useEffect, useRef } from 'react';

export default function Background() {
  const glow = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const move = (e) => {
      if (!glow.current) return;
      glow.current.style.left = e.clientX + 'px';
      glow.current.style.top = e.clientY + 'px';
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <>
      <div className="noise" />
      <div className="blob a" />
      <div className="blob b" />
      <div className="cursor-glow" ref={glow} />
    </>
  );
}
