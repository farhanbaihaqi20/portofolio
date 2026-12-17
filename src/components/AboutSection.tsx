import { ArrowUpRight } from 'lucide-react';
import { profile } from '../content/profile';
import { Reveal } from './Reveal';

export function AboutSection() {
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
              <span className="section-kicker">Background &amp; Stack</span>
              <h2 className="section-title">Profile &amp; Technical Capabilities</h2>
            </div>
            <div className="section-meta">{totalTools} TOOLS ACROSS 4 DOMAINS</div>
          </header>
        </Reveal>

        <Reveal delay={55}>
          <div className="about-top-grid">
            <div className="about-bio">
              {profile.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <aside className="profile-spec-card" aria-label="Education and honors">
              <div className="profile-spec-head">
                <span>ACADEMIC &amp; RECOGNITION RECORD</span>
                <span>UNNES</span>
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
              <span className="capabilities-title">TECHNICAL STACK</span>
              <div className="capabilities-legend" aria-label="Skill tier legend">
                <span className="legend-item">
                  <span className="tier-dot is-primary" aria-hidden="true" />
                  <span>Daily driver</span>
                </span>
                <span className="legend-item">
                  <span className="tier-dot" aria-hidden="true" />
                  <span>Applied &amp; practiced</span>
                </span>
              </div>
            </div>

            <div className="capabilities-grid" aria-label="Technical skills matrix">
              {profile.skills.map((group) => (
                <div key={group.id} className="cap-card">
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
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className={`cap-chip${item.primary ? ' is-primary' : ''}`}
                      >
                        <span
                          className={`tier-dot${item.primary ? ' is-primary' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{item.name}</span>
                      </li>
                    ))}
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
