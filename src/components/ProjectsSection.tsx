import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Eye,
  GitBranch,
  Globe,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { formatMonthYear, projects } from '../content';
import type { ProjectItem } from '../content/types';
import { trackPointer } from '../utils/pointer';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem, initialTab: 'live' | 'spec') => void;
}

type StackFilter = 'all' | 'web' | 'supabase' | 'ml';

const PROJECT_FILTERS: { id: StackFilter; label: string; match: (p: ProjectItem) => boolean }[] = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'web',
    label: 'React / Next.js',
    match: (p) => p.stack.some((s) => /react|next\.js/i.test(s)),
  },
  {
    id: 'supabase',
    label: 'Supabase',
    match: (p) => p.stack.some((s) => /supabase/i.test(s)),
  },
  {
    id: 'ml',
    label: 'Python & ML',
    match: (p) => p.stack.some((s) => /python|streamlit/i.test(s)),
  },
];

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const [cardMode, setCardMode] = useState<Record<string, 'desktop' | 'mobile'>>({});
  const [stackFilter, setStackFilter] = useState<StackFilter>('all');
  const [copiedCloneId, setCopiedCloneId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    const active = PROJECT_FILTERS.find((f) => f.id === stackFilter) ?? PROJECT_FILTERS[0];
    return projects.filter(active.match);
  }, [stackFilter]);

  const handleCopyClone = async (project: ProjectItem) => {
    const cloneCmd = `git clone ${project.repoUrl}.git`;
    try {
      await navigator.clipboard.writeText(cloneCmd);
      setCopiedCloneId(project.id);
      window.setTimeout(() => {
        setCopiedCloneId((curr) => (curr === project.id ? null : curr));
      }, 1800);
    } catch {
      // clipboard unavailable
    }
  };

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

        <Reveal delay={40}>
          <div className="project-filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter projects by tech stack">
              {PROJECT_FILTERS.map((f) => {
                const count = projects.filter(f.match).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={stackFilter === f.id}
                    className={`filter-tab${stackFilter === f.id ? ' is-active' : ''}`}
                    onClick={() => setStackFilter(f.id)}
                  >
                    <span>{f.label}</span>
                    <span className="filter-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <span className="filter-summary-mono">
              showing {filteredProjects.length} of {projects.length} repos
            </span>
          </div>
        </Reveal>

        <div key={stackFilter} className="project-list view-swap">
          {filteredProjects.map((project, index) => {
            const displayHost = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : project.repoUrl.replace(/^https?:\/\//, '');
            const isLiveIframe = project.embedMode === 'iframe' && Boolean(project.liveUrl);
            const hasPreview = isLiveIframe || project.embedMode === 'interactive-preview';
            const hasResponsiveBoth = Boolean(
              project.screenshot && project.gallery && project.gallery.length >= 3,
            );
            const activeView = cardMode[project.id] ?? 'desktop';

            const badgeLabel = isLiveIframe
              ? '200 OK · EMBED'
              : project.embedMode === 'interactive-preview'
                ? '200 OK · LIVE'
                : 'REPO ONLY';

            const ctaLabel = isLiveIframe
              ? 'Live Web & Spec'
              : project.embedMode === 'interactive-preview'
                ? 'App Preview & Spec'
                : 'Read Case Study';

            return (
              <Reveal key={project.id} delay={Math.min(index * 50, 160)}>
                <article
                  className={`project-row surface-sheen is-clickable${project.flagship ? ' is-flagship' : ''}`}
                  onMouseMove={trackPointer}
                  onClick={() => onInspectProject(project, hasPreview ? 'live' : 'spec')}
                >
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

                    <div className="project-actions" onClick={(e) => e.stopPropagation()}>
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
                        <span>Repo</span>
                        <ArrowUpRight size={13} strokeWidth={1.75} />
                      </a>

                      <button
                        type="button"
                        className="btn-ghost btn-sm clone-btn"
                        onClick={() => handleCopyClone(project)}
                        title={`Copy: git clone ${project.repoUrl}.git`}
                      >
                        {copiedCloneId === project.id ? (
                          <Check size={13} strokeWidth={2} />
                        ) : (
                          <GitBranch size={13} strokeWidth={1.75} />
                        )}
                        <span>{copiedCloneId === project.id ? 'Copied clone' : 'git clone'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="project-preview-col">
                    <div className="project-browser-bar">
                      <div className="browser-url-wrap">
                        <span className="chrome-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </span>
                        <span className="project-url-text">
                          <span className="url-proto">https://</span>
                          {displayHost}
                        </span>
                      </div>

                      {hasResponsiveBoth ? (
                        <div
                          className="card-vp-toggle"
                          role="group"
                          aria-label={`Switch ${project.title} preview aspect`}
                          onClick={(e) => e.stopPropagation()}
                        >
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
                        <span className="browser-status-code">{badgeLabel}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="project-shot-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectProject(project, hasPreview ? 'live' : 'spec');
                      }}
                      aria-label={`Inspect ${project.title} in workbench`}
                    >
                      <div key={activeView} className="view-swap">
                        {hasResponsiveBoth && activeView === 'mobile' && project.gallery ? (
                          <div className="flagship-gallery-strip">
                            {project.gallery.slice(0, 3).map((screen) => (
                              <figure key={screen.src} className="phone-shot">
                                <img
                                  src={screen.src}
                                  alt={`${project.title}, ${screen.label}`}
                                  loading="lazy"
                                />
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
                            <div className="spec-preview-headline">
                              {project.specPreview.headline}
                            </div>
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
