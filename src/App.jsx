import Background from './components/Background.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Process from './components/Process.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Background />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Process />
      <Experience />
      <Skills />
      <Contact />
      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Youssef Ibrahem</span>
          <span className="mono">Designed &amp; built with React · Cairo 🇪🇬</span>
        </div>
      </footer>
    </>
  );
}
