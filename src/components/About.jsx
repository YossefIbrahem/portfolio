import { Reveal, SectionHead } from './ui.jsx';

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead eyebrow="About">
          Data in, <span className="grad">decisions out</span>, with every step in between done carefully.
        </SectionHead>
        <div className="about-grid">
          <Reveal delay={2} className="about-text">
            <p>I'm a <strong>Machine Learning &amp; Data Science</strong> developer based in Cairo, studying at the <strong>Arab Academy for Science, Technology &amp; Maritime Transport</strong>. I recently completed the <strong>Machine Learning for Data Analysis</strong> track at NTI, the National Telecommunication Institute.</p>
            <p>I care about the parts that are easy to skip: spotting prices that are actually down payments, learning outlier limits from the training set only, and keeping preprocessing inside a <strong>Pipeline</strong> so nothing leaks. Then I benchmark every sensible model, tune the best ones, and evaluate on the test set exactly once.</p>
            <p>When Hugging Face put Gradio hosting behind a paywall, I didn't stop there. I <strong>re-implemented my scikit-learn pipelines in JavaScript</strong> so the models run in the browser, matching Python's output to within 0.000007 EGP.</p>
          </Reveal>
          <Reveal delay={3} className="card terminal">
            <div className="bar"><i /><i /><i /><em>youssef.py</em></div>
            <pre>
<span className="k">class</span> <span className="f">Youssef</span>(<span className="f">Engineer</span>):{'\n'}
{'    '}location  = <span className="s">"Cairo, Egypt"</span>{'\n'}
{'    '}role      = <span className="s">"Co-Founder @ Kexalo"</span>{'\n'}
{'    '}focus     = [<span className="s">"ML"</span>, <span className="s">"Data Analysis"</span>,{'\n'}
{'                 '}<span className="s">"Computer Vision"</span>,{'\n'}
{'                 '}<span className="s">"Full-stack AI apps"</span>]{'\n'}
{'    '}stack     = {'{'}<span className="s">"py"</span>: [<span className="s">"sklearn"</span>, <span className="s">"xgboost"</span>,{'\n'}
{'                        '}<span className="s">"pytorch"</span>, <span className="s">"pandas"</span>],{'\n'}
{'                 '}<span className="s">"web"</span>: [<span className="s">"Next.js"</span>, <span className="s">"FastAPI"</span>,{'\n'}
{'                         '}<span className="s">"Node.js"</span>]{'}'}{'\n\n'}
{'    '}<span className="k">def</span> <span className="f">build</span>(self, data):{'\n'}
{'        '}<span className="c"># clean → EDA → pipeline → tune → ship</span>{'\n'}
{'        '}<span className="k">return</span> self.deploy(self.train(data)){'\n\n'}
<span className="c">&gt;&gt;&gt;</span> Youssef().status{'\n'}
<span className="s">'open_to_work'</span>  <span className="c"># ✓</span>
            </pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
