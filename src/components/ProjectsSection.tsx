import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  Check,
  Code2,
  Eye,
  GitBranch,
  Globe,
  LayoutGrid,
  List,
  Lock,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { formatMonthYear, projects } from '../content';
import type { ProjectItem } from '../content/types';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem, initialTab: 'live' | 'spec') => void;
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
}

type StackFilter = 'all' | 'web' | 'supabase' | 'ml';
type ViewMode = 'card' | 'list';

const PROJECT_FILTERS: {
  id: StackFilter;
  label: string;
  dotColor?: string;
  match: (p: ProjectItem) => boolean;
}[] = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'web',
    label: 'React / Next.js',
    dotColor: 'var(--syn-keyword)',
    match: (p) => p.stack.some((s) => /react|next\.js/i.test(s)),
  },
  {
    id: 'supabase',
    label: 'Supabase',
    dotColor: 'var(--syn-string)',
    match: (p) => p.stack.some((s) => /supabase/i.test(s)),
  },
  {
    id: 'ml',
    label: 'Python & ML',
    dotColor: 'var(--syn-type)',
    match: (p) => p.stack.some((s) => /python|streamlit/i.test(s)),
  },
];

function formatProjectStatus(status: ProjectItem['status']): string {
  if (status === 'Live') return 'Deployed';
  if (status === 'Active Development') return 'Active Dev';
  return status;
}

function getRepoSlug(repoUrl: string): { owner: string; repo: string } {
  const clean = repoUrl.replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/, '').replace(/\/$/, '');
  const parts = clean.split('/');
  if (parts.length >= 2) {
    return { owner: parts[0], repo: parts[1] };
  }
  return { owner: 'repo', repo: clean };
}

function getPrimaryLang(stack: string[]): { name: string; color: string } {
  if (stack.some((s) => /^typescript$/i.test(s))) {
    return { name: 'TypeScript', color: 'var(--syn-keyword)' };
  }
  if (stack.some((s) => /^python$/i.test(s))) {
    return { name: 'Python', color: 'var(--syn-type)' };
  }
  if (stack.some((s) => /^javascript$/i.test(s))) {
    return { name: 'JavaScript', color: 'var(--accent-warn)' };
  }
  return { name: stack[0] ?? 'Code', color: 'var(--syn-string)' };
}

export function ProjectsSection({ onInspectProject, onNotify }: ProjectsSectionProps) {
  const deployedCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const [cardMode, setCardMode] = useState<Record<string, 'desktop' | 'mobile'>>({});
  const [stackFilter, setStackFilter] = useState<StackFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [copiedCloneId, setCopiedCloneId] = useState<string | null>(null);
  const viewToggle = useSlidingIndicator<HTMLDivElement>(viewMode);

  const filteredProjects = useMemo(() => {
    const active = PROJECT_FILTERS.find((f) => f.id === stackFilter) ?? PROJECT_FILTERS[0];
    return projects.filter(active.match);
  }, [stackFilter]);

  const handleCopyClone = async (project: ProjectItem) => {
    const cloneCmd = `git clone ${project.repoUrl}.git`;
    const slug = getRepoSlug(project.repoUrl);
    try {
      await navigator.clipboard.writeText(cloneCmd);
      setCopiedCloneId(project.id);
      onNotify?.(`copied git clone ${slug.repo}.git`, 'success');
      window.setTimeout(() => {
        setCopiedCloneId((curr) => (curr === project.id ? null : curr));
      }, 1800);
    } catch {
      onNotify?.('clipboard unavailable — copy the repo command manually', 'info');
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
              <span className="section-kicker">~/projects · pinned repositories</span>
              <h2 className="section-title">Selected Projects &amp; Workbench</h2>
            </div>
            <div className="section-meta">
              {projects.length} REPOS · {deployedCount} DEPLOYED
            </div>
          </header>
        </Reveal>

        <Reveal delay={40}>
          <div className="project-filter-bar">
            <div className="filter-tabs project-filter-tabs" role="group" aria-label="Filter projects by tech stack">
              {PROJECT_FILTERS.map((f) => {
                const count = projects.filter(f.match).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={stackFilter === f.id}
                    className={`filter-tab${stackFilter === f.id ? ' is-active' : ''}`}
                    onClick={() => setStackFilter(f.id)}
                  >
                    {f.dotColor && (
                      <span
                        className="filter-lang-dot"
                        style={{ backgroundColor: f.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{f.label}</span>
                    <span className="filter-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="project-toolbar-right">
              <span className="filter-summary-mono">
                <span className="filter-prompt">$</span> ls --filter={stackFilter} ({filteredProjects.length}/{projects.length})
              </span>

              <div
                ref={viewToggle.containerRef}
                className="view-toggle has-sliding-indicator"
                role="group"
                aria-label="Project layout view"
              >
                <span className="sliding-indicator" style={viewToggle.indicatorStyle} aria-hidden="true" />
                <button
                  type="button"
                  className={`view-toggle-btn${viewMode === 'card' ? ' is-active' : ''}`}
                  aria-pressed={viewMode === 'card'}
                  onClick={() => setViewMode('card')}
                >
                  <LayoutGrid size={13} strokeWidth={1.75} />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn${viewMode === 'list' ? ' is-active' : ''}`}
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                >
                  <List size={13} strokeWidth={1.75} />
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {viewMode === 'list' ? (
          <div key={`${stackFilter}-list`} className="repo-list-shell view-swap">
            <div className="file-header-bar">
              <span className="file-header-path">
                <BookMarked size={13} strokeWidth={1.75} className="cli-icon" aria-hidden="true" />
                <span>farhanbaihaqi20 / repositories</span>
              </span>
              <span className="file-header-meta">{filteredProjects.length} MATCHED</span>
            </div>

            {filteredProjects.map((project, index) => {
              const slug = getRepoSlug(project.repoUrl);
              const primaryLang = getPrimaryLang(project.stack);
              const isLiveIframe = project.embedMode === 'iframe' && Boolean(project.liveUrl);
              const hasPreview = isLiveIframe || project.embedMode === 'interactive-preview';
              const isWip = /active|dev/i.test(project.status);

              return (
                <article
                  key={project.id}
                  className="repo-list-row stagger-row"
                  style={{ animationDelay: `${Math.min(index * 45, 180)}ms` }}
                >
                  <div className="repo-list-main">
                    <div className="repo-list-top">
                      <span className="repo-slug">
                        <span className="repo-slug-owner">{slug.owner}/</span>
                        <span className="repo-slug-name">{slug.repo}</span>
                      </span>
                      <span className="repo-pill">Public</span>
                      {project.flagship && <span className="flagship-badge">PINNED</span>}
                      <span className={`project-status${isWip ? ' is-warn' : ''}`}>
                        <span className={`status-dot${isWip ? ' is-warn' : ' is-live'}`} aria-hidden="true" />
                        <span>{formatProjectStatus(project.status)}</span>
                      </span>
                    </div>

                    <h3 className="repo-list-title">{project.title}</h3>
                    <p className="repo-list-summary">{project.summary}</p>

                    <div className="repo-list-meta">
                      <span className="lang-meta">
                        <span className="lang-dot" style={{ backgroundColor: primaryLang.color }} aria-hidden="true" />
                        <span>{primaryLang.name}</span>
                      </span>
                      <span className="repo-meta-sep">·</span>
                      <span>{project.code}</span>
                      <span className="repo-meta-sep">·</span>
                      <span>Updated {formatMonthYear(project.date)}</span>
                    </div>
                  </div>

                  <div className="repo-list-actions">
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => onInspectProject(project, hasPreview ? 'live' : 'spec')}
                    >
                      <Eye size={13} strokeWidth={1.75} />
                      <span>Inspect</span>
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost btn-sm"
                        title="Open website"
                      >
                        <Globe size={13} strokeWidth={1.75} />
                        <span>Visit</span>
                        <ArrowUpRight size={12} strokeWidth={1.75} />
                      </a>
                    )}
                    <button
                      type="button"
                      className={`btn-ghost btn-sm clone-btn${copiedCloneId === project.id ? ' is-copied' : ''}`}
                      onClick={() => handleCopyClone(project)}
                      title={`Copy: git clone ${project.repoUrl}.git`}
                    >
                      {copiedCloneId === project.id ? (
                        <span className="copy-check-pop">
                          <Check size={12} strokeWidth={2} />
                        </span>
                      ) : (
                        <GitBranch size={12} strokeWidth={1.75} />
                      )}
                      <span>{copiedCloneId === project.id ? 'copied!' : 'clone'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div key={`${stackFilter}-card`} className="project-list">
            {filteredProjects.map((project, index) => {
              const displayHost = project.liveUrl
                ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                : project.repoUrl.replace(/^https?:\/\//, '');
              const slug = getRepoSlug(project.repoUrl);
              const primaryLang = getPrimaryLang(project.stack);
              const isWip = /active|dev/i.test(project.status);
              const isLiveIframe = project.embedMode === 'iframe' && Boolean(project.liveUrl);
              const hasPreview = isLiveIframe || project.embedMode === 'interactive-preview';
              const hasResponsiveBoth = Boolean(
                project.screenshot && project.gallery && project.gallery.length >= 3,
              );
              const activeView = cardMode[project.id] ?? 'desktop';

              const badgeLabel = isLiveIframe
                ? '200 OK · EMBED'
                : project.embedMode === 'interactive-preview'
                  ? '200 OK'
                  : 'REPO';

              const badgeShort = isLiveIframe
                ? 'EMBED'
                : project.embedMode === 'interactive-preview'
                  ? '200 OK'
                  : 'REPO';

              const ctaLabel = isLiveIframe
                ? 'Inspect & Spec'
                : project.embedMode === 'interactive-preview'
                  ? 'Preview & Spec'
                  : 'Case Study';

              const captionLabel = isLiveIframe
                ? 'workbench://embed'
                : hasResponsiveBoth
                  ? 'responsive pwa · desktop & mobile'
                  : project.embedMode === 'interactive-preview'
                    ? 'workbench://preview'
                    : 'spec://architecture';

              return (
                <article
                  key={project.id}
                  className={`project-row dev-frame view-swap${project.flagship ? ' is-flagship' : ''}`}
                  style={{ animationDelay: `${Math.min(index * 55, 220)}ms` }}
                >
                  <div className="project-info">
                    <div>
                      <div className="project-top-meta">
                        {project.flagship && <span className="flagship-badge">PINNED</span>}
                        <span className="project-code">{project.code}</span>
                        <span className="repo-pill">Public</span>
                        <span className={`project-status${isWip ? ' is-warn' : ''}`}>
                          <span className={`status-dot${isWip ? ' is-warn' : ' is-live'}`} aria-hidden="true" />
                          <span>{formatProjectStatus(project.status)}</span>
                        </span>
                      </div>

                      <div className="project-repo-line">
                        <BookMarked size={13} strokeWidth={1.75} className="repo-line-icon" aria-hidden="true" />
                        <span className="repo-slug">
                          <span className="repo-slug-owner">{slug.owner}/</span>
                          <span className="repo-slug-name">{slug.repo}</span>
                        </span>
                        <span className="meta-dot" aria-hidden="true">·</span>
                        <span className="project-role-text">{formatMonthYear(project.date)}</span>
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>

                      <div className="project-stack" aria-label="Tech stack">
                        <span className="tag lang-tag">
                          <span className="lang-dot" style={{ backgroundColor: primaryLang.color }} aria-hidden="true" />
                          <span>{primaryLang.name}</span>
                        </span>
                        {project.stack
                          .filter((tech) => tech.toLowerCase() !== primaryLang.name.toLowerCase())
                          .map((tech) => (
                            <span key={tech} className="tag">
                              {tech}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div
                      className={`project-actions${!project.liveUrl ? ' is-no-live' : ''}`}
                    >
                      <button
                        type="button"
                        className="btn-primary btn-sm action-primary"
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
                          className="btn-secondary btn-sm action-site"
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
                        className="btn-ghost btn-sm action-repo"
                      >
                        <Code2 size={14} strokeWidth={1.75} />
                        <span>Repo</span>
                        <ArrowUpRight size={13} strokeWidth={1.75} />
                      </a>

                      <button
                        type="button"
                        className={`btn-ghost btn-sm clone-btn${copiedCloneId === project.id ? ' is-copied' : ''}`}
                        onClick={() => handleCopyClone(project)}
                        title={`Copy: git clone ${project.repoUrl}.git`}
                      >
                        {copiedCloneId === project.id ? (
                          <span className="copy-check-pop">
                            <Check size={13} strokeWidth={2} />
                          </span>
                        ) : (
                          <GitBranch size={13} strokeWidth={1.75} />
                        )}
                        <span>{copiedCloneId === project.id ? 'copied!' : 'git clone'}</span>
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
                        <span className="browser-code-mobile">{project.code}</span>
                        {project.flagship && (
                          <span className="browser-flagship-mobile">PINNED</span>
                        )}
                        <span className="project-url-text">
                          <Lock size={10} strokeWidth={1.8} className="url-lock" aria-hidden="true" />
                          <span className="url-proto">https://</span>
                          {displayHost}
                        </span>
                      </div>

                      <span className="browser-status-code">
                        <span className="status-full">{badgeLabel}</span>
                        <span className="status-short">{badgeShort}</span>
                      </span>
                    </div>

                    <div className="project-shot-btn">
                      <button
                        type="button"
                        className="project-shot-open"
                        onClick={() => onInspectProject(project, hasPreview ? 'live' : 'spec')}
                        aria-label={`Inspect ${project.title} in workbench`}
                      >
                        <div key={activeView} className="project-shot-visual preview-swap">
                          {hasResponsiveBoth && activeView === 'mobile' && project.gallery ? (
                            <div className="flagship-gallery-strip">
                              {project.gallery.slice(0, 3).map((screen) => {
                                const shortCaption = screen.label
                                  .replace(/^Home Dashboard$/i, 'Home')
                                  .replace(/^Multi-Wallet Finance$/i, 'Finance')
                                  .replace(/^Academics & GPA$/i, 'Academics');
                                return (
                                  <figure key={screen.src} className="phone-shot">
                                    <img
                                      src={screen.src}
                                      alt={`${project.title}, ${screen.label}`}
                                      loading="lazy"
                                    />
                                    <figcaption>{shortCaption}</figcaption>
                                  </figure>
                                );
                              })}
                            </div>
                          ) : project.screenshot ? (
                            <div className="project-shot-frame">
                              <img
                                src={project.screenshot}
                                alt={`Screenshot of ${project.title}`}
                                loading="lazy"
                              />
                              <span className="shot-inspect-badge" aria-hidden="true">
                                inspect ↗
                              </span>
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
                      </button>

                      <div className="project-shot-caption">
                        {hasResponsiveBoth ? (
                          <div
                            className="card-vp-toggle"
                            role="group"
                            aria-label={`Switch ${project.title} preview aspect`}
                          >
                            <button
                              type="button"
                              className={`card-vp-btn${activeView === 'desktop' ? ' is-active' : ''}`}
                              aria-pressed={activeView === 'desktop'}
                              onClick={() => setCardMode((m) => ({ ...m, [project.id]: 'desktop' }))}
                            >
                              <Monitor size={11} strokeWidth={1.75} />
                              <span>Desktop</span>
                            </button>
                            <button
                              type="button"
                              className={`card-vp-btn${activeView === 'mobile' ? ' is-active' : ''}`}
                              aria-pressed={activeView === 'mobile'}
                              onClick={() => setCardMode((m) => ({ ...m, [project.id]: 'mobile' }))}
                            >
                              <Smartphone size={11} strokeWidth={1.75} />
                              <span>Mobile</span>
                            </button>
                          </div>
                        ) : (
                          <span className="caption-cmd">{captionLabel}</span>
                        )}
                        <span className="caption-arrow" aria-hidden="true">OPEN →</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
