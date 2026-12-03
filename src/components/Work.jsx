import { useState } from 'react';
import ModelRace from './ModelRace.jsx';
import ProjectCard, { useCardFx } from './ProjectCard.jsx';
import { projects, filters, studyGuides } from '../data/content.js';
import { Reveal, SectionHead, ArrowUpRight, ext } from './ui.jsx';

function EgyptFeature() {
  return (
    <Reveal as="article" className="card featured">
      <div className="media"><img src="assets/egypt-app.jpg" alt="Egypt House Price Prediction live web app" loading="lazy" /></div>
      <div className="body">
        <div className="tags"><span className="tag live">Live</span><span className="tag">Final project · NTI</span><span className="tag">Regression</span></div>
        <h3>Egypt House Price Prediction</h3>
        <p>How much is a home in Egypt worth? I trained on 27k+ real listings where every column was text and full of "Unknown" values, compared 13 regressors, and shipped the tuned SVR as an instant-estimate web app that runs entirely in the browser.</p>
        <div className="metrics">
          <div className="metric"><b className="grad">0.67</b><span>Test R² (log price)</span></div>
          <div className="metric"><b>25%</b><span>Median error</span></div>
          <div className="metric"><b>15.2k</b><span>Support vectors in JS</span></div>
        </div>
        <div className="chips">{['scikit-learn', 'SVR', 'GridSearchCV', 'Pipeline', 'JavaScript', 'Hugging Face'].map((c) => <span key={c} className="chip">{c}</span>)}</div>
        <div className="links">
          <a className="btn btn-primary" href="https://huggingface.co/spaces/YoussefIbrahem0/egypt-house-price-prediction" {...ext}>Try the live app <ArrowUpRight /></a>
          <a className="btn btn-ghost" href="https://github.com/YossefIbrahem/NTI-Machine-Learning/tree/main/Final_Project" {...ext}>Source code</a>
        </div>
      </div>
    </Reveal>
  );
}

function Insights() {
  return (
    <div className="insights">
      <Reveal delay={1} className="card insight">
        <img src="assets/actual-vs-predicted.png" alt="Actual vs predicted prices" loading="lazy" />
        <h5>Actual vs predicted</h5>
        <p>The tuned SVR on the held-out test set. 74% of predictions land within ±50% of the true price.</p>
      </Reveal>
      <Reveal delay={2} className="card insight">
        <img src="assets/feature-importance.png" alt="Permutation feature importance" loading="lazy" />
        <h5>What drives price</h5>
        <p>Permutation importance puts <b className="hl">Compound</b>, <b className="hl">Area</b> and <b className="hl">City</b> on top: location and size.</p>
      </Reveal>
      <Reveal delay={3} className="card insight">
        <h5>Browser = Python, exactly</h5>
        <div className="big grad">7×10⁻⁶</div>
        <p>The largest gap in EGP between the JavaScript port and <span className="mono">model.predict</span>, across 3,011 test inputs.</p>
        <div className="bars-mini">
          {[['Twin House', 51, '18%'], ['Apartment', 57, '20%'], ['Chalet', 100, '35%']].map(([n, w, v]) => (
            <div key={n}><span>{n}</span><i style={{ width: `${w}%` }} /><span>{v}</span></div>
          ))}
        </div>
        <p className="tiny">Median error by property type</p>
      </Reveal>
    </div>
  );
}

function OilSpillFeature() {
  return (
    <Reveal as="article" className="card featured reverse">
      <div className="body">
        <div className="tags"><span className="tag cyan">Deep learning</span><span className="tag">Computer vision</span><span className="tag">Mobile app</span></div>
        <h3>Oil Spill Detection from Satellite Radar</h3>
        <p>Semantic segmentation of SAR images into sea, oil spill, look-alike, ship and land. I compared a U-Net trained from scratch with an ImageNet-pretrained DeepLabV3+ across 5 experiments on Kaggle GPUs, then served both models through a FastAPI backend to an Expo app for iOS, Android and web.</p>
        <div className="metrics">
          <div className="metric"><b className="grad">0.677</b><span>Test mIoU (DeepLabV3+)</span></div>
          <div className="metric"><b>96.2%</b><span>Pixel accuracy</span></div>
          <div className="metric"><b>+58%</b><span>mIoU over U-Net baseline</span></div>
        </div>
        <div className="chips">{['PyTorch', 'U-Net', 'DeepLabV3+', 'Focal + Dice loss', 'FastAPI', 'Expo / React Native'].map((c) => <span key={c} className="chip">{c}</span>)}</div>
        <div className="links">
          <a className="btn btn-primary" href="https://github.com/YossefIbrahem/oil-spill-segmentation" {...ext}>View on GitHub <ArrowUpRight /></a>
        </div>
      </div>
      <div className="media"><img src="assets/oil-spill.jpg" alt="Oil spill segmentation: SAR input, ground truth and model predictions" loading="lazy" /></div>
    </Reveal>
  );
}

function StudyGuides({ hidden }) {
  const { revealClass, ...fx } = useCardFx();
  return (
    <article {...fx} className={`card proj wide ${revealClass}${hidden ? ' hide' : ''}`}>
      <div className="sg">
        <div>
          <div className="top"><span className="num">SIDE PROJECTS</span><span className="tag live">3 live</span></div>
          <h3>Interactive Study Guides</h3>
          <p>Static study sites I built for university courses, with live demos, practice questions, solved problem sets and cheat sheets. Classmates use them to revise before exams.</p>
        </div>
        <div className="guides">
          {studyGuides.map((g) => (
            <a key={g.href} href={g.href} {...ext}><b>{g.title}</b><span>{g.sub}</span><ArrowUpRight /></a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  const show = (tags) => filter === 'all' || tags.includes(filter);

  return (
    <section id="work" className="work">
      <div className="wrap">
        <SectionHead eyebrow="Selected work" sub="Each project follows the same full workflow, and the best ones are deployed as web apps you can try right now.">
          Models that <span className="grad">leave the notebook</span>.
        </SectionHead>

        <EgyptFeature />
        <ModelRace />
        <Insights />
        <OilSpillFeature />

        <Reveal className="filters">
          {filters.map(([key, label]) => (
            <button key={key} className={filter === key ? 'on' : ''} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </Reveal>

        <div className="grid">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} delay={i % 3} hidden={!show(p.tags)} />)}
          <StudyGuides hidden={!show(['live', 'full'])} />
        </div>

        <Reveal className="card more">
          <div>
            <div className="mono more-label">+ 20 PRACTICE NOTEBOOKS</div>
            <div className="more-text">Adult Census Income · Bank Marketing · Ames Housing · Breast Cancer Wisconsin · Telecom Churn · Laptop Prices · Used Cars · WiDS Datathon · Employee Attrition · SF Salaries &amp; more</div>
          </div>
          <a className="btn btn-ghost" href="https://github.com/YossefIbrahem/NTI-Machine-Learning/tree/main/Practice_Notebooks" {...ext}>Browse notebooks</a>
        </Reveal>
      </div>
    </section>
  );
}
