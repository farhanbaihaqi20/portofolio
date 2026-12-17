import { useState } from 'react';
import { ArrowUpRight, Code2, Eye, Globe, Monitor, Smartphone } from 'lucide-react';
import { formatMonthYear, projects } from '../content';
import type { ProjectItem } from '../content/types';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem, initialTab: 'live' | 'spec') => void;
}

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const [cardMode, setCardMode] = useState<Record<string, 'desktop' | 'mobile'>>({});

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <span className="section-index" aria-hidden="true">
              01
            </span>
            <div className="section-title-group">
              <span className="section-kicker">Selected Work</span>
              <h2 className="section-title">Deployed Projects &amp; Live Workbench</h2>
            </div>
            <div className="section-meta">
              {projects.length} PROJECTS · {liveCount} LIVE DEPLOYMENTS
            </div>
          </header>
        </Reveal>

        <div className="project-list">
          {projects.map((project, index) => {
            const displayHost = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : project.repoUrl.replace(/^https?:\/\//, '');
            const isLiveIframe = project.embedMode === 'iframe' && Boolean(project.liveUrl);
            const hasPreview = isLiveIframe || project.embedMode === 'interactive-preview';
            const hasResponsiveBoth = Boolean(project.screenshot && project.gallery && project.gallery.length >= 3);
            const activeView = cardMode[project.id] ?? 'desktop';

            const badgeLabel = isLiveIframe
              ? 'LIVE EMBED'
              : project.embedMode === 'interactive-preview'
                ? 'APP PREVIEW'
                : 'CASE STUDY';

            const ctaLabel = isLiveIframe
              ? 'Live Web & Spec'
              : project.embedMode === 'interactive-preview'
                ? 'App Preview & Spec'
                : 'Read Case Study';

            return (
              <Reveal key={project.id} delay={Math.min(index * 55, 180)}>
                <article className={`project-row${project.flagship ? ' is-flagship' : ''}`}>
                  <div className="project-info">
                    <div>
                      <div className="project-top-meta">
                        {project.flagship && <span className="flagship-badge">MAIN HIGHLIGHT</span>}
                        <span className="project-code">{project.code}</span>
                        <span>{project.role}</span>
                        <span>·</span>
                        <span>{formatMonthYear(project.date)}</span>
                        <span className="project-status">
                          <span className="status-dot" aria-hidden="true" />
                          <span>{project.status}</span>
                        </span>
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>

                      <div className="project-stack" aria-label="Tech stack">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn-primary btn-sm"
                        onClick={() => onInspectProject(project, hasPreview ? 'live' : 'spec')}
                      >
                        <Eye size={14} strokeWidth={1.75} />
                        <span>{ctaLabel}</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary btn-sm"
                        >
                          <Globe size={14} strokeWidth={1.75} />
                          <span>Open Site</span>
                          <ArrowUpRight size={13} strokeWidth={1.75} />
                        </a>
                      )}

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost btn-sm"
                      >
                        <Code2 size={14} strokeWidth={1.75} />
                        <span>Repository</span>
                        <ArrowUpRight size={13} strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>

                  <div className="project-preview-col">
                    <div className="project-browser-bar">
                      <span className="project-url-text">{displayHost}</span>

                      {hasResponsiveBoth ? (
                        <div className="card-vp-toggle" role="group" aria-label={`Switch ${project.title} preview aspect`}>
                          <button
                            type="button"
                            className={`card-vp-btn${activeView === 'desktop' ? ' is-active' : ''}`}
                            onClick={() => setCardMode((m) => ({ ...m, [project.id]: 'desktop' }))}
                          >
                            <Monitor size={11} strokeWidth={1.75} />
                            <span>Desktop</span>
                          </button>
                          <button
                            type="button"
                            className={`card-vp-btn${activeView === 'mobile' ? ' is-active' : ''}`}
                            onClick={() => setCardMode((m) => ({ ...m, [project.id]: 'mobile' }))}
                          >
                            <Smartphone size={11} strokeWidth={1.75} />
                            <span>Mobile</span>
                          </button>
                        </div>
                      ) : (
                        <span>{badgeLabel}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="project-shot-btn"
                      onClick={() => onInspectProject(project, hasPreview ? 'live' : 'spec')}
                      aria-label={`Inspect ${project.title} in workbench`}
                    >
                      <div key={activeView} className="view-swap">
                        {hasResponsiveBoth && activeView === 'mobile' && project.gallery ? (
                          <div className="flagship-gallery-strip">
                            {project.gallery.slice(0, 3).map((screen) => (
                              <figure key={screen.src} className="phone-shot">
                                <img src={screen.src} alt={`${project.title}, ${screen.label}`} loading="lazy" />
                                <figcaption>{screen.label}</figcaption>
                              </figure>
                            ))}
                          </div>
                        ) : project.screenshot ? (
                          <div className="project-shot-frame">
                            <img
                              src={project.screenshot}
                              alt={`Screenshot of ${project.title}`}
                              loading="lazy"
                            />
                          </div>
                        ) : project.specPreview ? (
                          <div className="spec-preview-sheet">
                            <div className="spec-preview-badge">{project.specPreview.badge}</div>
                            <div className="spec-preview-headline">{project.specPreview.headline}</div>
                            <dl className="spec-preview-grid">
                              {project.specPreview.metrics.map((m) => (
                                <div key={m.label} className="spec-preview-cell">
                                  <dt>{m.label}</dt>
                                  <dd>{m.value}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ) : null}
                      </div>

                      <div className="project-shot-caption">
                        <span>
                          {isLiveIframe
                            ? 'Click to run live web app inside workbench'
                            : hasResponsiveBoth
                              ? 'Responsive Desktop & Mobile PWA · Click to inspect'
                              : project.embedMode === 'interactive-preview'
                                ? 'Click to inspect preview & launch live app'
                                : 'Click to inspect architecture & evaluation details'}
                        </span>
                        <span className="caption-arrow">OPEN →</span>
                      </div>
                    </button>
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
