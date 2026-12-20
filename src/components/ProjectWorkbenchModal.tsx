import { useEffect, useState } from 'react';
import {
  AppWindow,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Globe,
  Layers,
  Lock,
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
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';

interface ProjectWorkbenchModalProps {
  project: ProjectItem;
  initialTab: 'live' | 'spec';
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
  onClose: () => void;
}

function getRepoSlug(repoUrl: string): string {
  return repoUrl
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/\.git$/, '')
    .replace(/\/$/, '');
}

function getShortScreenLabel(label: string): string {
  return label
    .replace(/^Home Dashboard$/i, 'Home')
    .replace(/^Multi-Wallet Finance$/i, 'Finance')
    .replace(/^Academics & GPA$/i, 'Academics')
    .replace(/^Extra & SehatKu$/i, 'Extra');
}

function formatStatusLabel(status: ProjectItem['status']): string {
  if (status === 'Active Development') return 'Active Dev';
  if (status === 'Live') return 'Live';
  return status;
}

function getShortEmbedStatus(project: ProjectItem, isLiveIframe: boolean): string {
  if (isLiveIframe) return 'Live sandboxed iframe · cold start may take a few seconds';
  if (project.embedNote && /X-Frame-Options/i.test(project.embedNote)) {
    return 'X-Frame-Options: DENY · static capture preview';
  }
  return 'Interactive preview';
}

export function ProjectWorkbenchModal({
  project,
  initialTab,
  onNotify,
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
  const [screenSlideDir, setScreenSlideDir] = useState<'next' | 'prev' | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const shellRef = useDialogFocus<HTMLDivElement>();
  const modeSeg = useSlidingIndicator<HTMLDivElement>(activeTab);
  const vpSeg = useSlidingIndicator<HTMLDivElement>(
    `${activeTab}:${isLiveIframe ? viewport : previewAspect}`,
  );

  const iframeSrc = project.embedUrl || project.liveUrl || '';
  const displayHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : getRepoSlug(project.repoUrl);
  const repoSlug = getRepoSlug(project.repoUrl);
  const isWip = /active|dev/i.test(project.status);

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

  const handleCopyUrl = async () => {
    const target = project.liveUrl ?? project.repoUrl;
    try {
      await navigator.clipboard.writeText(target);
      setCopiedUrl(true);
      onNotify?.(`copied ${displayHost}`, 'success');
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      onNotify?.('clipboard unavailable — copy the URL manually', 'info');
    }
  };

  const handlePopoutWindow = () => {
    if (!project.liveUrl) return;
    const preferMobile = previewAspect === 'mobile' && hasMobileGallery;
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

  const activeScreen = project.gallery?.[activeScreenIdx];
  const viewportBadgeLabel = isLiveIframe
    ? viewport === 'desktop'
      ? 'LIVE · 100%'
      : viewport === 'tablet'
        ? 'LIVE · 768px'
        : 'LIVE · 390px'
    : previewAspect === 'mobile'
      ? '390px · PWA'
      : '1280×800';

  const statusMeta =
    activeTab === 'spec'
      ? repoSlug
      : getShortEmbedStatus(project, isLiveIframe);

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
      <div className="modal-shell wb-shell" ref={shellRef} tabIndex={-1}>
        {/* Title Bar: GitHub/Linear single-row identity + clean close */}
        <header className="wb-titlebar">
          <div className="wb-identity">
            <span className="project-code font-mono wb-code">{project.code}</span>
            <h3 id="workbench-title" className="wb-title">
              {project.title}
            </h3>
            <span className={`wb-status-pill${isWip ? ' is-warn' : ''}`}>
              <span className={`status-dot${isWip ? ' is-warn' : ' is-live'}`} aria-hidden="true" />
              <span>{formatStatusLabel(project.status)}</span>
            </span>
          </div>

          <div className="wb-title-actions">
            <span className="wb-esc-hint" aria-hidden="true">
              <kbd className="kbd-cap">esc</kbd>
            </span>
            <button
              type="button"
              className="util-btn wb-close-btn"
              onClick={onClose}
              aria-label="Close workbench"
              title="Close (Esc)"
            >
              <X size={15} strokeWidth={1.75} />
            </button>
          </div>
        </header>

        {/* Sub-Toolbar: strictly view-switching controls, zero duplicate links */}
        <div className="wb-toolbar">
          <div
            ref={modeSeg.containerRef}
            className="segmented wb-seg has-sliding-indicator"
            role="group"
            aria-label="Inspection mode"
          >
            <span className="sliding-indicator" style={modeSeg.indicatorStyle} aria-hidden="true" />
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
                <span>{isLiveIframe ? 'Live Web' : 'Preview'}</span>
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

          <div className="wb-toolbar-right">
            {activeTab === 'live' && isLiveIframe && (
              <>
                <div
                  ref={vpSeg.containerRef}
                  className="segmented wb-seg has-sliding-indicator"
                  role="group"
                  aria-label="Viewport size"
                >
                  <span className="sliding-indicator" style={vpSeg.indicatorStyle} aria-hidden="true" />
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'desktop' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'desktop'}
                    onClick={() => setViewport('desktop')}
                    title="Desktop 100%"
                  >
                    <Monitor size={13} strokeWidth={1.75} />
                    <span className="wb-vp-label">Desktop</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'tablet' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'tablet'}
                    onClick={() => setViewport('tablet')}
                    title="Tablet 768px"
                  >
                    <Tablet size={13} strokeWidth={1.75} />
                    <span>768</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn${viewport === 'mobile' ? ' is-active' : ''}`}
                    aria-pressed={viewport === 'mobile'}
                    onClick={() => setViewport('mobile')}
                    title="Mobile 390px"
                  >
                    <Smartphone size={13} strokeWidth={1.75} />
                    <span>390</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="util-btn wb-reload-btn"
                  onClick={handleReload}
                  aria-label="Reload live preview"
                  title="Reload live preview"
                >
                  <RefreshCw size={13} strokeWidth={1.75} />
                </button>
              </>
            )}

            {activeTab === 'live' && isInteractivePreview && hasResponsiveBoth && (
              <div
                ref={vpSeg.containerRef}
                className="segmented wb-seg has-sliding-indicator"
                role="group"
                aria-label="Responsive aspect preview"
              >
                <span className="sliding-indicator" style={vpSeg.indicatorStyle} aria-hidden="true" />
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

            {activeTab === 'spec' && (
              <span className="wb-spec-meta font-mono">
                {formatMonthYear(project.date)} · {project.role}
              </span>
            )}
          </div>
        </div>

        {/* Main Scrollable Workbench Content */}
        <div className="workbench-body">
          {activeTab === 'live' && isLiveIframe && project.liveUrl ? (
            <div className="iframe-stage wb-iframe-stage">
              <div className={`wb-browser iframe-frame-wrapper vp-${viewport}`}>
                <div className="wb-browser-bar">
                  <div className="wb-url-group">
                    <span className="chrome-dots wb-chrome-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                    <Lock size={11} strokeWidth={1.75} className="wb-url-lock" aria-hidden="true" />
                    <span className="wb-url-host">{displayHost}</span>
                    <button
                      type="button"
                      className="wb-copy-btn"
                      onClick={handleCopyUrl}
                      aria-label={`Copy URL ${displayHost}`}
                      title="Copy URL"
                    >
                      {copiedUrl ? (
                        <span className="copy-check-pop">
                          <Check size={11} strokeWidth={2} />
                        </span>
                      ) : (
                        <Copy size={11} strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                  <span className="wb-vp-badge">{viewportBadgeLabel}</span>
                </div>

                <div className="wb-iframe-inner">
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
            </div>
          ) : activeTab === 'live' && isInteractivePreview ? (
            <div className="preview-stage wb-preview-stage">
              {previewAspect === 'mobile' && hasMobileGallery && project.gallery ? (
                <div className="mobile-sim-layout wb-mobile-layout">
                  <div className="mobile-sim-sidebar wb-mobile-sidebar">
                    <div className="sim-kicker wb-sim-only-desktop">
                      <ShieldCheck size={13} strokeWidth={1.75} />
                      <span>MOBILE PWA INSPECTOR</span>
                    </div>
                    <h4 className="sim-heading wb-sim-only-desktop">{project.title}</h4>
                    <p className="sim-desc wb-sim-only-desktop">{project.summary}</p>

                    <div className="wb-screen-list" role="group" aria-label="App screens">
                      {project.gallery.map((screen, idx) => (
                        <button
                          key={screen.src}
                          type="button"
                          aria-pressed={activeScreenIdx === idx}
                          className={`wb-screen-btn${activeScreenIdx === idx ? ' is-active' : ''}`}
                          onClick={() => {
                            if (idx !== activeScreenIdx) {
                              setScreenSlideDir(idx > activeScreenIdx ? 'next' : 'prev');
                              setActiveScreenIdx(idx);
                            }
                          }}
                        >
                          <span className="wb-screen-idx">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="wb-screen-full">{screen.label}</span>
                          <span className="wb-screen-short">{getShortScreenLabel(screen.label)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="wb-browser wb-phone-frame">
                    <div className="wb-browser-bar">
                      <div className="wb-url-group">
                        <Lock size={10} strokeWidth={1.75} className="wb-url-lock" aria-hidden="true" />
                        <span className="wb-url-host">{displayHost}</span>
                      </div>
                      <span className="wb-vp-badge">{viewportBadgeLabel}</span>
                    </div>
                    <div
                      key={activeScreenIdx}
                      className={`sim-device-screen ${
                        screenSlideDir === 'next'
                          ? 'slide-from-right'
                          : screenSlideDir === 'prev'
                            ? 'slide-from-left'
                            : 'view-swap'
                      }`}
                    >
                      <img
                        src={activeScreen?.src}
                        alt={`${project.title}, ${activeScreen?.label}`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="wb-desktop-layout">
                  <div className="wb-browser">
                    <div className="wb-browser-bar">
                      <div className="wb-url-group">
                        <span className="chrome-dots wb-chrome-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </span>
                        <Lock size={11} strokeWidth={1.75} className="wb-url-lock" aria-hidden="true" />
                        <span className="wb-url-host">{displayHost}</span>
                        <button
                          type="button"
                          className="wb-copy-btn"
                          onClick={handleCopyUrl}
                          aria-label={`Copy URL ${displayHost}`}
                          title="Copy URL"
                        >
                          {copiedUrl ? (
                            <span className="copy-check-pop">
                              <Check size={11} strokeWidth={2} />
                            </span>
                          ) : (
                            <Copy size={11} strokeWidth={1.75} />
                          )}
                        </button>
                      </div>
                      <span className="wb-vp-badge">{viewportBadgeLabel}</span>
                    </div>

                    <div className="desktop-sim-content wb-desktop-content">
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

                  {/* Concise mobile-only context sheet below desktop capture (zero duplicate actions) */}
                  <div className="wb-mobile-brief">
                    <div className="wb-mobile-brief-meta font-mono">
                      <span>{project.role}</span>
                      <span>·</span>
                      <span>{formatMonthYear(project.date)}</span>
                    </div>
                    <p className="wb-mobile-brief-summary">{project.summary}</p>
                    <div className="wb-mobile-brief-tags" aria-label="Tech stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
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

                  <div className="wb-stack-list" aria-label="Tech stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="project-top-meta wb-case-meta-mobile">
                    <span>{project.role}</span>
                    <span>·</span>
                    <span>{formatMonthYear(project.date)}</span>
                    <span>·</span>
                    <span>{formatStatusLabel(project.status)}</span>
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

        {/* Single Unified Footer Action Bar — zero duplicate links anywhere in modal */}
        <footer className="wb-footer">
          <div className="wb-footer-meta" title={project.embedNote ?? repoSlug}>
            <ShieldCheck size={13} strokeWidth={1.75} className="wb-footer-icon" aria-hidden="true" />
            <span className="wb-footer-note">{statusMeta}</span>
          </div>

          <div className="wb-footer-actions">
            {isInteractivePreview && project.liveUrl && activeTab === 'live' && (
              <button
                type="button"
                className="util-btn wb-popout-btn"
                onClick={handlePopoutWindow}
                aria-label={
                  previewAspect === 'mobile'
                    ? 'Open in compact mobile window (430×820)'
                    : 'Open in compact desktop window (1220×800)'
                }
                title={
                  previewAspect === 'mobile'
                    ? 'Pop-out mobile window (430×820)'
                    : 'Pop-out desktop window (1220×800)'
                }
              >
                <AppWindow size={13} strokeWidth={1.75} />
              </button>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`${project.liveUrl ? 'btn-secondary' : 'btn-primary'} btn-sm wb-action-btn`}
            >
              <Code2 size={14} strokeWidth={1.75} />
              <span>GitHub</span>
              <ArrowUpRight size={13} strokeWidth={1.75} />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary btn-sm wb-action-btn"
              >
                <span>Open Live</span>
                <ArrowUpRight size={13} strokeWidth={1.75} />
              </a>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
