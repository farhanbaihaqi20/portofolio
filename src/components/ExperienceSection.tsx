import { experience } from '../content/experience';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-index" aria-hidden="true">
              03
            </span>
            <div className="section-title-group">
              <span className="section-kicker">git log · timeline</span>
              <h2 className="section-title">Experience &amp; Technical Training</h2>
            </div>
            <div className="section-meta">{experience.length} COMMITS · 2025 - 2026</div>
          </header>
        </Reveal>

        <div className="exp-ledger git-timeline">
          {experience.map((item, index) => {
            const refTag = item.ongoing
              ? 'HEAD -> main'
              : `v${item.sortDate.slice(0, 7).replace('-', '.')}`;

            return (
              <Reveal key={item.id} delay={Math.min(index * 45, 180)}>
                <article className={`exp-row${item.ongoing ? ' is-head' : ''}`}>
                  <div className="git-rail" aria-hidden="true">
                    <span className={`git-node${item.ongoing ? ' is-head' : ''}`} />
                  </div>

                  <div className="exp-left">
                    <span className={`git-ref${item.ongoing ? ' is-head' : ''}`}>{refTag}</span>
                    <span className="exp-period">{item.period}</span>
                    <span className="exp-category">{item.category}</span>
                  </div>

                  <div className="exp-right">
                    <h3 className="exp-role">{item.role}</h3>
                    <p className="exp-org">{item.organization}</p>
                    <p className="exp-summary">{item.summary}</p>
                    <div className="exp-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
