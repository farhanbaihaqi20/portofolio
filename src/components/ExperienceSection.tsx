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
              <span className="section-kicker">Timeline</span>
              <h2 className="section-title">Experience &amp; Technical Training</h2>
            </div>
            <div className="section-meta">{experience.length} MILESTONES · 2025 - 2026</div>
          </header>
        </Reveal>

        <div className="exp-ledger">
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index * 45, 180)}>
              <article className="exp-row">
                <div className="exp-left">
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
          ))}
        </div>
      </div>
    </section>
  );
}
