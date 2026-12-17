import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { certificates, projects } from '../content';
import { experience } from '../content/experience';
import { profile } from '../content/profile';

export function HeroDossier() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="reveal">
          <div className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-headline reveal reveal-d1">
            {profile.headlinePrimary} <em>{profile.headlineAccent}</em>
          </h1>

          <p className="hero-sub reveal reveal-d2">{profile.subheadline}</p>

          <div className="hero-actions reveal reveal-d2">
            <a href="#projects" className="btn-primary">
              <span>Inspect Projects</span>
              <ArrowDownRight size={15} strokeWidth={1.75} />
            </a>
            <a href="#credentials" className="btn-secondary">
              <span>Certificates ({certificates.length})</span>
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                <FileText size={14} strokeWidth={1.75} />
                <span>CV PDF</span>
              </a>
            )}
          </div>

          <div className="hero-now reveal reveal-d3">
            <div className="hero-now-label">Currently · Semarang, ID</div>
            <p>{profile.nowSummary}</p>
          </div>
        </div>

        <aside className="dossier-card reveal reveal-d2" aria-label="Profile overview">
          <div className="dossier-head">
            <span>PROFILE · {profile.handle.toUpperCase()}</span>
            <span>UNNES · CS</span>
          </div>

          <div className="dossier-portrait-wrap">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="dossier-portrait"
              loading="eager"
            />
          </div>

          <dl className="dossier-specs">
            <div className="dossier-row">
              <dt>Institution</dt>
              <dd>{profile.university}</dd>
            </div>
            <div className="dossier-row">
              <dt>Standing</dt>
              <dd>{profile.semester}</dd>
            </div>
            <div className="dossier-row">
              <dt>Focus</dt>
              <dd>{profile.degreeFocus}</dd>
            </div>
            <div className="dossier-row">
              <dt>Base</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>

          <div className="dossier-metrics">
            <a href="#projects" className="dossier-metric">
              <span className="dossier-metric-num">{String(projects.length).padStart(2, '0')}</span>
              <span className="dossier-metric-label">Projects</span>
            </a>
            <a href="#credentials" className="dossier-metric">
              <span className="dossier-metric-num">{String(certificates.length).padStart(2, '0')}</span>
              <span className="dossier-metric-label">Certificates</span>
            </a>
            <a href="#experience" className="dossier-metric">
              <span className="dossier-metric-num">{String(experience.length).padStart(2, '0')}</span>
              <span className="dossier-metric-label">Milestones</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
