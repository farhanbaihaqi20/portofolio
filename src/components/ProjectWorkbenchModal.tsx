import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { formatMonthYear } from '../content';
import type { ProjectItem, ViewportPreset } from '../content/types';
import { useDialogFocus } from '../hooks/useDialogFocus';

interface ProjectWorkbenchModalProps {
  project: ProjectItem;
  initialTab: 'live' | 'spec';
  onClose: () => void;
}

export function ProjectWorkbenchModal({
  project,
  initialTab,
  onClose,
}: ProjectWorkbenchModalProps) {
  const isLiveIframe = project.embedMode === 'iframe' && Boolean(project.liveUrl);
  const isInteractivePreview = project.embedMode === 'interactive-preview';
  const hasPreviewTab = isLiveIframe || isInteractivePreview;
  const hasDesktopShot = Boolean(project.screenshot);
  const hasMobileGallery = Boolean(project.gallery && project.gallery.length > 0);
  const hasResponsiveBoth = hasDesktopShot && hasMobileGallery;

  const [activeTab, setActiveTab] = useState<'live' | 'spec'>(hasPreviewTab ? initialTab : 'spec');
  const [viewport, setViewport] = useState<ViewportPreset>(project.defaultViewport ?? 'desktop');
  const [previewAspect, setPreviewAspect] = useState<'desktop' | 'mobile'>(
    hasDesktopShot ? 'desktop' : 'mobile',
  );
  const [reloadNonce, setReloadNonce] = useState(0);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const shellRef = useDialogFocus<HTMLDivElement>();

  const iframeSrc = project.embedUrl || project.liveUrl || '';
  const displayHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.repoUrl.replace(/^https?:\/\//, '');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleReload = () => {
    setFrameLoaded(false);
    setReloadNonce((n) => n + 1);
  };

  const handleLaunchLiveWindow = (preferMobile = false) => {
    if (!project.liveUrl) return;
    const w = preferMobile ? 430 : 1220;
    const h = preferMobile ? 820 : 800;
    const left = Math.max(0, Math.round((window.screen.width - w) / 2));
    const top = Math.max(0, Math.round((window.screen.height - h) / 2));
    window.open(
      project.liveUrl,
      `live_${project.id}`,
      `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`,
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workbench-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-shell" ref={shellRef} tabIndex={-1}>
        <div className="modal-header">
          <div className="modal-top-bar">
            <div className="modal-title-row">
              <span className="project-code font-mono">{project.code}</span>
              <h3 id="workbench-title" className="modal-title">
                {project.title}
              </h3>
              <span className="tag modal-status-tag">{project.status}</span>
            </div>

            <button
              type="button"
              className="util-btn modal-close-mobile"
              onClick={onClose}
              aria-label="Close workbench"
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          </div>

          <div className="modal-controls">
            <div className="segmented" role="group" aria-label="Inspection mode">
              {hasPreviewTab && (
                <button
                  type="button"
                  aria-pressed={activeTab === 'live'}
                  className={`segmented-btn${activeTab === 'live' ? ' is-active' : ''}`}
                  onClick={() => setActiveTab('live')}
                >
                  {isLiveIframe ? (
                    <Globe size={13} strokeWidth={1.75} />
                  ) : (
                    <Layers size={13} strokeWidth={1.75} />
                  )}
                  <span>{isLiveIframe ? 'Live Web' : 'App Preview'}</span>
                </button>
              )}
              <button
                type="button"
                aria-pressed={activeTab === 'spec'}
                className={`segmented-btn${activeTab === 'spec' ? ' is-active' : ''}`}
                onClick={() => setActiveTab('spec')}
              >
                <FileText size={13} strokeWidth={1.75} />
                <span>Case Study</span>
              </button>
            </div>

            {activeTab === 'live' && isLiveIframe && (
              <>
                <div className="segmented" role="group" aria-label="Viewport size">
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'desktop' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'desktop'}
                    onClick={() => setViewport('desktop')}
                    title="Desktop 100%"
                  >
                    <Monitor size={13} strokeWidth={1.75} />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'tablet' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'tablet'}
                    onClick={() => setViewport('tablet')}
                    title="Tablet 768px"
                  >
                    <Tablet size={13} strokeWidth={1.75} />
                    <span>768px</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'mobile' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'mobile'}
                    onClick={() => setViewport('mobile')}
                    title="Mobile 390px"
                  >
                    <Smartphone size={13} strokeWidth={1.75} />
                    <span>390px</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="util-btn"
                  onClick={handleReload}
                  aria-label="Reload live preview"
                  title="Reload live preview"
                >
                  <RefreshCw size={13} strokeWidth={1.75} />
                </button>
              </>
            )}

            {activeTab === 'live' && isInteractivePreview && hasResponsiveBoth && (
              <div className="segmented" role="group" aria-label="Responsive aspect preview">
                <button
                  type="button"
                  className={`segmented-btn${previewAspect === 'desktop' ? ' is-active' : ''}`}
                  aria-pressed={previewAspect === 'desktop'}
                  onClick={() => setPreviewAspect('desktop')}
                >
                  <Monitor size={13} strokeWidth={1.75} />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  className={`segmented-btn${previewAspect === 'mobile' ? ' is-active' : ''}`}
                  aria-pressed={previewAspect === 'mobile'}
                  onClick={() => setPreviewAspect('mobile')}
                >
                  <Smartphone size={13} strokeWidth={1.75} />
                  <span>Mobile ({project.gallery!.length})</span>
                </button>
              </div>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="util-btn modal-ext-link"
                title="Open live website in new tab"
              >
                <span>Live</span>
                <ArrowUpRight size={13} strokeWidth={1.75} />
              </a>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="util-btn modal-ext-link"
              title="Open GitHub repository"
            >
              <Code2 size={13} strokeWidth={1.75} />
              <span>Repo</span>
            </a>

            <button
              type="button"
              className="util-btn modal-close-desktop"
              onClick={onClose}
              aria-label="Close workbench"
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="workbench-body">
          {activeTab === 'live' && isLiveIframe && project.liveUrl ? (
            <>
              <div className="iframe-stage">
                <div className={`iframe-frame-wrapper vp-${viewport}`}>
                  {!frameLoaded && (
                    <div className="iframe-loading">
                      <span>Connecting to {displayHost} …</span>
                      <span className="kbd-hint">
                        {project.embedNote ?? 'Loading live deployment inside sandboxed frame'}
                      </span>
                    </div>
                  )}
                  <iframe
                    key={`${project.id}-${reloadNonce}`}
                    src={iframeSrc}
                    title={`Live preview of ${project.title}`}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    referrerPolicy="no-referrer"
                    onLoad={() => setFrameLoaded(true)}
                  />
                </div>
              </div>

              <div className="workbench-footnote">
                <span>
                  {project.embedNote ?? 'Interactive live deployment running inside sandboxed frame.'}
                </span>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn-ghost btn-sm"
                    onClick={() => setActiveTab('spec')}
                  >
                    Case Study
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    <span>Open Full Tab</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </>
          ) : activeTab === 'live' && isInteractivePreview ? (
            <>
              <div className="preview-stage">
                {previewAspect === 'mobile' && hasMobileGallery && project.gallery ? (
                  <div className="mobile-sim-layout">
                    <div className="mobile-sim-sidebar">
                      <div className="sim-kicker">
                        <ShieldCheck size={13} strokeWidth={1.75} />
                        <span>MOBILE PWA SCREEN INSPECTOR</span>
                      </div>
                      <h4 className="sim-heading">{project.title}</h4>
                      <p className="sim-desc">{project.summary}</p>

                      <div className="sim-screen-list" role="group" aria-label="App screens">
                        {project.gallery.map((screen, idx) => (
                          <button
                            key={screen.src}
                            type="button"
                            aria-pressed={activeScreenIdx === idx}
                            className={`sim-screen-btn${activeScreenIdx === idx ? ' is-active' : ''}`}
                            onClick={() => setActiveScreenIdx(idx)}
                          >
                            <span className="font-mono">{String(idx + 1).padStart(2, '0')}</span>
                            <span>{screen.label}</span>
                          </button>
                        ))}
                      </div>

                      {project.liveUrl && (
                        <div className="sim-launch-group">
                          <button
                            type="button"
                            className="btn-primary btn-sm"
                            onClick={() => handleLaunchLiveWindow(true)}
                          >
                            <ExternalLink size={13} strokeWidth={1.75} />
                            <span>Launch Mobile Window</span>
                          </button>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary btn-sm"
                          >
                            <span>Open Full Tab</span>
                            <ArrowUpRight size={13} strokeWidth={1.75} />
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="mobile-sim-device">
                      <div className="sim-device-bar">
                        <span>{displayHost}</span>
                        <span>390px PWA</span>
                      </div>
                      <div key={activeScreenIdx} className="sim-device-screen view-swap">
                        <img
                          src={project.gallery[activeScreenIdx]?.src}
                          alt={`${project.title}, ${project.gallery[activeScreenIdx]?.label}`}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="desktop-sim-layout">
                    <div className="desktop-sim-browser">
                      <div className="sim-device-bar">
                        <span>https://{displayHost}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <ShieldCheck size={12} strokeWidth={1.75} />
                          <span>DESKTOP 1280×800 CAPTURE</span>
                        </span>
                      </div>

                      <div className="desktop-sim-content">
                        {project.screenshot ? (
                          <img
                            src={project.screenshot}
                            alt={`${project.title} desktop live deployment preview`}
                            className="desktop-sim-img"
                          />
                        ) : project.specPreview ? (
                          <div className="spec-preview-sheet" style={{ margin: '1.25rem' }}>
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
                    </div>

                    {project.liveUrl && (
                      <div className="sim-launch-bar">
                        <button
                          type="button"
                          className="btn-primary btn-sm"
                          onClick={() => handleLaunchLiveWindow(false)}
                        >
                          <ExternalLink size={13} strokeWidth={1.75} />
                          <span>Launch Live App Window</span>
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary btn-sm"
                        >
                          <span>Open {displayHost}</span>
                          <ArrowUpRight size={13} strokeWidth={1.75} />
                        </a>
                        {hasResponsiveBoth && (
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => setPreviewAspect('mobile')}
                          >
                            <Smartphone size={13} strokeWidth={1.75} />
                            <span>View Mobile Screens</span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-ghost btn-sm"
                          onClick={() => setActiveTab('spec')}
                        >
                          Read Full Case Study
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="workbench-footnote">
                <span className="footnote-text">
                  {project.embedNote ??
                    'Production host enforces anti-clickjacking headers (X-Frame-Options: DENY). Launch the live app window to interact directly.'}
                </span>
                <button
                  type="button"
                  className="btn-ghost btn-sm"
                  onClick={() => setActiveTab('spec')}
                >
                  Case Study →
                </button>
              </div>
            </>
          ) : (
            <div className="case-study-scroll">
              <div className="case-study-grid">
                <div>
                  {project.screenshot && (
                    <div className="case-shot" style={{ marginBottom: hasMobileGallery ? '1rem' : 0 }}>
                      <img src={project.screenshot} alt={`${project.title} desktop view`} />
                    </div>
                  )}

                  {project.gallery && project.gallery.length > 0 ? (
                    <div className="case-gallery-grid">
                      {project.gallery.map((screen) => (
                        <figure key={screen.src} className="phone-shot">
                          <img src={screen.src} alt={`${project.title}, ${screen.label}`} />
                          <figcaption>{screen.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : !project.screenshot && project.specPreview ? (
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

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginTop: '1rem',
                    }}
                  >
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.6rem',
                      marginTop: '1.15rem',
                    }}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary btn-sm"
                      >
                        <Globe size={14} strokeWidth={1.75} />
                        <span>Visit Live Website</span>
                        <ArrowUpRight size={13} strokeWidth={1.75} />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={project.liveUrl ? 'btn-secondary btn-sm' : 'btn-primary btn-sm'}
                    >
                      <Code2 size={14} strokeWidth={1.75} />
                      <span>Inspect Source Repo</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                  </div>
                </div>

                <div>
                  <div className="project-top-meta" style={{ marginBottom: '1.2rem' }}>
                    <span>{project.role}</span>
                    <span>·</span>
                    <span>{formatMonthYear(project.date)}</span>
                    <span>·</span>
                    <span>{project.status}</span>
                  </div>

                  <div className="case-block">
                    <h4>Problem Statement</h4>
                    <p>{project.caseStudy.problem}</p>
                  </div>

                  <div className="case-block">
                    <h4>Engineering Solution</h4>
                    <p>{project.caseStudy.solution}</p>
                  </div>

                  <div className="case-block">
                    <h4>Key Highlights</h4>
                    <ul className="case-highlights">
                      {project.caseStudy.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {project.caseStudy.teamNote && (
                    <div className="case-block">
                      <h4>Context &amp; Credits</h4>
                      <p>{project.caseStudy.teamNote}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
