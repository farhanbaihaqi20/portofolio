import { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { profile } from '../content/profile';
import { trackPointer } from '../utils/pointer';
import { Reveal } from './Reveal';

type TierFilter = 'all' | 'primary' | 'applied';

export function AboutSection() {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const totalTools = profile.skills.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-index" aria-hidden="true">
              04
            </span>
            <div className="section-title-group">
              <span className="section-kicker">~/profile · stack.manifest</span>
              <h2 className="section-title">Profile &amp; Technical Capabilities</h2>
            </div>
            <div className="section-meta">{totalTools} TOOLS ACROSS 4 DOMAINS</div>
          </header>
        </Reveal>

        <Reveal delay={55}>
          <div className="about-top-grid">
            <article className="readme-card" aria-label="Profile README">
              <div className="file-header-bar">
                <span className="file-header-path">
                  <BookOpen size={13} strokeWidth={1.75} className="cli-icon" aria-hidden="true" />
                  <span>{profile.handle} / README.md</span>
                </span>
                <span className="file-header-meta">MD · READ-ONLY</span>
              </div>

              <div className="readme-body">
                <div className="readme-md-h">## overview</div>
                {profile.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </article>

            <aside className="profile-spec-card" aria-label="Education and honors">
              <div className="file-header-bar">
                <span className="file-header-path">
                  <span className="dossier-file-dot" aria-hidden="true" />
                  academic.record.json
                </span>
                <span className="file-header-meta">UNNES</span>
              </div>

              <dl className="profile-spec-list">
                <div className="profile-spec-row">
                  <dt>Institution</dt>
                  <dd>{profile.university}</dd>
                </div>
                <div className="profile-spec-row">
                  <dt>Standing</dt>
                  <dd>{profile.semester}</dd>
                </div>
                <div className="profile-spec-row">
                  <dt>Highlights</dt>
                  <dd>
                    <ul className="honors-list">
                      {profile.honors.map((honor) => (
                        <li key={honor}>{honor}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                {profile.socials.orcid && (
                  <div className="profile-spec-row">
                    <dt>Research ID</dt>
                    <dd>
                      <a
                        href={profile.socials.orcid}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-link font-mono"
                      >
                        <span>ORCID {profile.socials.orcidId}</span>
                        <ArrowUpRight size={12} strokeWidth={1.75} />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <div className="capabilities-wrap">
            <div className="capabilities-bar">
              <span className="capabilities-title">stack.manifest.json</span>
              <div className="tier-filter-group" role="tablist" aria-label="Filter skill tier">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === 'all'}
                  className={`tier-filter-btn${tierFilter === 'all' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('all')}
                >
                  All ({totalTools})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === 'primary'}
                  className={`tier-filter-btn${tierFilter === 'primary' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('primary')}
                >
                  <span className="tier-dot is-primary" aria-hidden="true" />
                  <span>Daily driver</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === 'applied'}
                  className={`tier-filter-btn${tierFilter === 'applied' ? ' is-active' : ''}`}
                  onClick={() => setTierFilter('applied')}
                >
                  <span className="tier-dot" aria-hidden="true" />
                  <span>Applied</span>
                </button>
              </div>
            </div>

            <div className="capabilities-grid" aria-label="Technical skills matrix">
              {profile.skills.map((group) => (
                <div
                  key={group.id}
                  className="cap-card surface-sheen"
                  onMouseMove={trackPointer}
                >
                  <div className="cap-card-head">
                    <div className="cap-card-title-row">
                      <span className="cap-code">{group.code}</span>
                      <h3 className="cap-title">{group.title}</h3>
                    </div>
                    <span className="cap-count">
                      {String(group.items.length).padStart(2, '0')} ITEMS
                    </span>
                  </div>

                  <p className="cap-subtitle">{group.subtitle}</p>

                  <ul className="cap-chips">
                    {group.items.map((item) => {
                      const dimmed =
                        (tierFilter === 'primary' && !item.primary) ||
                        (tierFilter === 'applied' && Boolean(item.primary));
                      return (
                        <li
                          key={item.name}
                          className={`cap-chip${item.primary ? ' is-primary' : ''}${dimmed ? ' is-dimmed' : ''}`}
                        >
                          <span
                            className={`tier-dot${item.primary ? ' is-primary' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
