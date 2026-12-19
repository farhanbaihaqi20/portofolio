import { experience } from '../content/experience';
import { Reveal } from './Reveal';

function shortHash(seed: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(7, '0').slice(0, 7);
}

function getCommitPrefix(category: string): { prefix: string; tone: 'keyword' | 'string' | 'type' } {
  if (/engineering/i.test(category)) return { prefix: 'feat', tone: 'keyword' };
  if (/competition/i.test(category)) return { prefix: 'ship', tone: 'type' };
  if (/research/i.test(category)) return { prefix: 'docs', tone: 'string' };
  if (/internship|award/i.test(category)) return { prefix: 'sec', tone: 'keyword' };
  if (/networking|data/i.test(category)) return { prefix: 'ops', tone: 'type' };
  return { prefix: 'chore', tone: 'string' };
}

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
              <span className="section-kicker">~/experience · git log --graph --oneline</span>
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
            const hash = shortHash(`${item.id}:${item.sortDate}`);
            const conv = getCommitPrefix(item.category);

            return (
              <Reveal key={item.id} delay={Math.min(index * 45, 180)}>
                <article className={`exp-row${item.ongoing ? ' is-head' : ''}`}>
                  <div className="git-rail" aria-hidden="true">
                    <span className={`git-node${item.ongoing ? ' is-head' : ''}`} />
                  </div>

                  <div className="exp-left">
                    <div className="git-ref-row">
                      <span className="git-hash">{hash}</span>
                      <span className={`git-ref${item.ongoing ? ' is-head' : ''}`}>{refTag}</span>
                    </div>
                    <span className="exp-period">{item.period}</span>
                    <span className="exp-category">{item.category}</span>
                  </div>

                  <div className="exp-right">
                    <h3 className="exp-role">
                      <span className={`commit-prefix is-${conv.tone}`}>{conv.prefix}:</span>
                      {item.role}
                    </h3>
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
