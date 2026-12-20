import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Download, FileText, Terminal } from 'lucide-react';
import { certificates, projects } from '../content';
import { experience } from '../content/experience';
import { profile } from '../content/profile';
import type { CvLang } from '../content/types';
import { ScrambleText } from './ScrambleText';
import { usePresenceExit } from '../hooks/usePresenceExit';

const KINETIC_INTERVAL_MS = 3400;

const KINETIC_MODES = [
  { verb: 'building', detail: 'full-stack web apps with React & TypeScript' },
  { verb: 'designing', detail: 'clean APIs, schemas & component systems' },
  { verb: 'debugging', detail: 'edge cases until the console stays quiet' },
  { verb: 'hardening', detail: 'auth flows, headers & Row Level Security' },
  { verb: 'automating', detail: 'repetitive tasks with Bash & Python scripts' },
  { verb: 'exploring', detail: 'Linux internals, networking & terminal tools' },
  { verb: 'practicing', detail: 'CTF labs, web exploits & log forensics' },
  { verb: 'shipping', detail: 'fast, accessible interfaces to production' },
  { verb: 'refactoring', detail: 'complex logic into clean, readable modules' },
  { verb: 'learning', detail: 'applied ML, computer vision & system design' },
  { verb: 'researching', detail: 'human-computer interaction & UX evaluation' },
  { verb: 'tuning', detail: 'performance, contrast & keyboard workflows' },
];

type ConsoleTab = 'now' | 'stack' | 'ping';

interface HeroDossierProps {
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
  onOpenCv?: (lang?: CvLang) => void;
}

export function HeroDossier({ onNotify, onOpenCv }: HeroDossierProps) {
  const [whoamiRun, setWhoamiRun] = useState(0);
  const [modeIndex, setModeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>('now');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [dlMenuOpen, setDlMenuOpen] = useState(false);
  const dlMenuRef = useRef<HTMLDivElement>(null);
  const { rendered: dlPopoverRendered, exiting: dlPopoverExiting } = usePresenceExit(dlMenuOpen, 140);

  useEffect(() => {
    if (!dlMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dlMenuRef.current && !dlMenuRef.current.contains(e.target as Node)) {
        setDlMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDlMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dlMenuOpen]);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setModeIndex((prev) => (prev + 1) % KINETIC_MODES.length);
    }, KINETIC_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const currentMode = KINETIC_MODES[modeIndex];

  const handleNextMode = () => {
    setModeIndex((prev) => (prev + 1) % KINETIC_MODES.length);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      onNotify?.(`copied ${profile.email}`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      onNotify?.('clipboard unavailable — select the address manually', 'info');
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="reveal">
          <button
            key={whoamiRun}
            type="button"
            className="cli-eyebrow cli-eyebrow-term"
            onClick={() => setWhoamiRun((n) => n + 1)}
            title="Click to re-run whoami"
            aria-label={`Terminal command whoami: ${profile.availability}. Click to replay`}
          >
            <Terminal size={13} strokeWidth={1.8} className="cli-icon" aria-hidden="true" />
            <span className="cli-prompt">$</span>
            <span className="cli-cmd cli-type-in">whoami</span>
            <span className="cli-stdout">
              <span className="cli-sep" aria-hidden="true">—</span>
              <span className="status-dot is-live" aria-hidden="true" />
              <span>{profile.availability}</span>
            </span>
          </button>

          <h1 className="hero-dev-title reveal reveal-d1">
            <span className="hero-greeting">Hi, I&apos;m</span>
            <span className="hero-name-line">
              <ScrambleText text="Farhan Baihaqi" durationMs={680} scrambleOnHover />
              <span className="hero-name-dot" aria-hidden="true">.</span>
            </span>
          </h1>

          <button
            type="button"
            className="hero-kinetic-bar reveal reveal-d2"
            onClick={handleNextMode}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            title="Click to cycle next"
          >
            <div className="kinetic-line">
              <span className="kinetic-prompt" aria-hidden="true">&gt;</span>
              <span className="kinetic-verb">{currentMode.verb}</span>
              <span className="kinetic-detail">
                <ScrambleText text={currentMode.detail} durationMs={480} />
                <span className="kinetic-cursor" aria-hidden="true" />
              </span>
            </div>
          </button>

          <p className="hero-sub reveal reveal-d2">{profile.subheadline}</p>

          <div className="hero-actions reveal reveal-d2">
            <a href="#projects" className="btn-primary hero-action-btn">
              <span>Inspect Projects</span>
              <ArrowDownRight size={15} strokeWidth={1.75} />
            </a>
            <a href="#credentials" className="btn-secondary hero-action-btn">
              <span>Certificates ({certificates.length})</span>
            </a>
            {profile.cvFiles && (
              <div className="hero-cv-group" ref={dlMenuRef}>
                <button
                  type="button"
                  className="btn-secondary hero-action-btn hero-cv-view"
                  onClick={() => onOpenCv?.('en')}
                  title="Open live CV viewer (EN / ID)"
                >
                  <FileText size={14} strokeWidth={1.75} />
                  <span>CV</span>
                </button>
                <button
                  type="button"
                  className={`btn-secondary hero-action-btn hero-cv-dl${dlMenuOpen ? ' is-open' : ''}`}
                  onClick={() => setDlMenuOpen((prev) => !prev)}
                  aria-expanded={dlMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Download CV PDF (choose EN or ID)"
                  title="Download CV PDF (EN / ID)"
                >
                  <Download size={14} strokeWidth={1.8} />
                </button>

                {dlPopoverRendered && (
                  <div
                    className={`cv-dl-popover is-popover-motion${dlPopoverExiting ? ' is-exiting' : ''}`}
                    role="menu"
                    aria-label="Choose CV language"
                  >
                    <div className="cv-dl-popover-head">
                      <span className="syn-k">$</span> download cv --lang
                    </div>
                    <a
                      role="menuitem"
                      href={profile.cvFiles.en}
                      download="Farhan-Baihaqi-CV-EN.pdf"
                      className="cv-dl-item"
                      onClick={() => {
                        setDlMenuOpen(false);
                        onNotify?.('downloading Farhan-Baihaqi-CV-EN.pdf', 'info');
                      }}
                    >
                      <span className="cv-dl-item-left">
                        <span className="cv-dl-code">EN</span>
                        <span>English</span>
                      </span>
                      <span className="cv-dl-ext">.pdf ↓</span>
                    </a>
                    <a
                      role="menuitem"
                      href={profile.cvFiles.id}
                      download="Farhan-Baihaqi-CV-ID.pdf"
                      className="cv-dl-item"
                      onClick={() => {
                        setDlMenuOpen(false);
                        onNotify?.('downloading Farhan-Baihaqi-CV-ID.pdf', 'info');
                      }}
                    >
                      <span className="cv-dl-item-left">
                        <span className="cv-dl-code">ID</span>
                        <span>Indonesia</span>
                      </span>
                      <span className="cv-dl-ext">.pdf ↓</span>
                    </a>
                  </div>
                )}
              </div>
            )}
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost hero-action-btn"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>

          <div className="dev-console reveal reveal-d3">
            <div className="dev-console-bar">
              <div className="dev-console-tabs" role="group" aria-label="Quick developer info">
                <button
                  type="button"
                  aria-pressed={consoleTab === 'now'}
                  className={`dev-tab${consoleTab === 'now' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('now')}
                >
                  now.txt
                </button>
                <button
                  type="button"
                  aria-pressed={consoleTab === 'stack'}
                  className={`dev-tab${consoleTab === 'stack' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('stack')}
                >
                  stack.cfg
                </button>
                <button
                  type="button"
                  aria-pressed={consoleTab === 'ping'}
                  className={`dev-tab${consoleTab === 'ping' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('ping')}
                >
                  ping.sh
                </button>
              </div>
              <span className="dev-console-hint">
                press <kbd className="kbd-cap">/</kbd> or <kbd className="kbd-cap">Ctrl+K</kbd>
              </span>
            </div>

            <div key={consoleTab} className="dev-console-body view-swap">
              {consoleTab === 'now' && (
                <div className="dev-lines">
                  <div className="dev-line">
                    <span className="dev-ln">01</span>
                    <span>
                      <span className="syn-c"># current environment &amp; focus</span>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="syn-k">location</span>
                      <span className="syn-p">: </span>
                      <span className="syn-s">&quot;Semarang, ID (UTC+7)&quot;</span>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">03</span>
                    <span>
                      <span className="syn-k">active</span>
                      <span className="syn-p">: </span>
                      <span className="syn-fn">{profile.nowSummary}</span>
                    </span>
                  </div>
                </div>
              )}

              {consoleTab === 'stack' && (
                <div className="dev-lines">
                  <div className="dev-line">
                    <span className="dev-ln">01</span>
                    <span>
                      <span className="syn-k">[frontend]</span>{' '}
                      <span className="syn-s">React, Next.js, TypeScript, Vite, PWA</span>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="syn-k">[backend]</span>{' '}
                      <span className="syn-fn">Supabase (Auth, RLS, Realtime), PostgreSQL, MariaDB</span>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">03</span>
                    <span>
                      <span className="syn-k">[security]</span>{' '}
                      <span className="syn-t">Linux / WSL, XSS, SQLi, IDOR, MikroTik, CTF</span>
                    </span>
                  </div>
                </div>
              )}

              {consoleTab === 'ping' && (
                <div className="dev-lines">
                  <div className="dev-line">
                    <span className="dev-ln">01</span>
                    <span className="dev-ping-row">
                      <span>
                        <span className="syn-k">$</span>{' '}
                        <span className="syn-fn">mail</span>{' '}
                        <span className="syn-s">{profile.email}</span>
                      </span>
                      <button type="button" className="dev-copy-btn" onClick={handleCopyEmail}>
                        {copiedEmail ? (
                          <span className="copy-check-pop">
                            <Check size={11} strokeWidth={2} />
                          </span>
                        ) : (
                          <Copy size={11} strokeWidth={1.75} />
                        )}
                        <span>{copiedEmail ? 'copied!' : 'copy'}</span>
                      </button>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="syn-k">$</span>{' '}
                      <span className="syn-fn">orcid</span>{' '}
                      <span className="syn-t">{profile.socials.orcidId}</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="dossier-card reveal reveal-d2" aria-label="Profile overview">
          <div className="dossier-head">
            <span className="dossier-file">
              <span className="dossier-file-dot" aria-hidden="true" />
              profile.json
            </span>
            <span className="dossier-head-status">UTF-8 · UNNES</span>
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
              <span className="dossier-metric-label">Repos</span>
            </a>
            <a href="#credentials" className="dossier-metric">
              <span className="dossier-metric-num">{String(certificates.length).padStart(2, '0')}</span>
              <span className="dossier-metric-label">Certs</span>
            </a>
            <a href="#experience" className="dossier-metric">
              <span className="dossier-metric-num">{String(experience.length).padStart(2, '0')}</span>
              <span className="dossier-metric-label">Commits</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
