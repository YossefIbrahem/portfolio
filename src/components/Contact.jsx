import { useState } from 'react';
import { profile } from '../data/content.js';
import { Reveal, SectionHead, GitHubIcon, LinkedInIcon, HFIcon, ext } from './ui.jsx';

export default function Contact() {
  const [toast, setToast] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* clipboard blocked */ }
    setToast(true);
    setTimeout(() => setToast(false), 1800);
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="Contact" center sub="Open to ML, data science and full-stack AI roles, whether on-site, hybrid or remote. Got a dataset or an idea? I'd love to hear about it.">
          Let's build<br /><span className="grad">something smart.</span>
        </SectionHead>
        <Reveal delay={3} className="cta">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            Email me
          </a>
          <button className="btn btn-ghost" onClick={copy}>Copy email</button>
        </Reveal>
        <Reveal delay={4} className="socials">
          <a href={profile.linkedin} {...ext} aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={profile.github} {...ext} aria-label="GitHub"><GitHubIcon /></a>
          <a href={profile.huggingface} {...ext} aria-label="Hugging Face"><HFIcon /></a>
        </Reveal>
      </div>
      <div className={`toast${toast ? ' show' : ''}`} role="status">Email copied ✓</div>
    </section>
  );
}
