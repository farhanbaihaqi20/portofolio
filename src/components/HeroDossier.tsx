import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, FileText, Terminal } from 'lucide-react';
import { certificates, projects } from '../content';
import { experience } from '../content/experience';
import { profile } from '../content/profile';
import { ScrambleText } from './ScrambleText';

const KINETIC_MODES = [
  { code: '01', verb: 'building', detail: 'web apps with React, Next.js & Supabase' },
  { code: '02', verb: 'shipping', detail: 'installable PWAs like MyKuliahLife' },
  { code: '03', verb: 'studying', detail: 'web security, CTF labs & networking' },
  { code: '04', verb: 'researching', detail: 'HCI evaluation & applied ML models' },
];

type ConsoleTab = 'now' | 'stack' | 'ping';

export function HeroDossier() {
  const [modeIndex, setModeIndex] = useState(0);
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>('now');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setModeIndex((prev) => (prev + 1) % KINETIC_MODES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const currentMode = KINETIC_MODES[modeIndex];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="reveal">
          <div className="cli-eyebrow">
            <Terminal size={13} strokeWidth={1.8} className="cli-icon" aria-hidden="true" />
            <span className="cli-cmd">whoami</span>
            <span className="cli-sep" aria-hidden="true">/</span>
            <span className="status-dot is-live" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-dev-title reveal reveal-d1">
            <span className="hero-greeting">Hi, I&apos;m</span>
            <span className="hero-name-line">
              <ScrambleText text="Farhan Baihaqi" durationMs={680} scrambleOnHover />
              <span className="hero-name-dot" aria-hidden="true">.</span>
            </span>
          </h1>

          <div className="hero-kinetic-bar reveal reveal-d2" aria-live="polite">
            <div className="kinetic-line">
              <span className="kinetic-prompt" aria-hidden="true">&gt;</span>
              <span className="kinetic-verb">{currentMode.verb}</span>
              <span className="kinetic-detail">
                <ScrambleText text={currentMode.detail} durationMs={460} />
                <span className="kinetic-cursor" aria-hidden="true" />
              </span>
            </div>

            <div className="kinetic-pips" role="tablist" aria-label="Focus areas">
              {KINETIC_MODES.map((m, idx) => (
                <button
                  key={m.code}
                  type="button"
                  role="tab"
                  aria-selected={modeIndex === idx}
                  className={`kinetic-pip${modeIndex === idx ? ' is-active' : ''}`}
                  onClick={() => setModeIndex(idx)}
                  title={`${m.verb} ${m.detail}`}
                >
                  {m.code}
                </button>
              ))}
            </div>
          </div>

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

          <div className="dev-console reveal reveal-d3">
            <div className="dev-console-bar">
              <div className="dev-console-tabs" role="tablist" aria-label="Quick developer info">
                <button
                  type="button"
                  role="tab"
                  aria-selected={consoleTab === 'now'}
                  className={`dev-tab${consoleTab === 'now' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('now')}
                >
                  now.txt
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={consoleTab === 'stack'}
                  className={`dev-tab${consoleTab === 'stack' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('stack')}
                >
                  stack.cfg
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={consoleTab === 'ping'}
                  className={`dev-tab${consoleTab === 'ping' ? ' is-active' : ''}`}
                  onClick={() => setConsoleTab('ping')}
                >
                  ping.sh
                </button>
              </div>
              <span className="dev-console-hint">press / or Ctrl+K</span>
            </div>

            <div key={consoleTab} className="dev-console-body view-swap">
              {consoleTab === 'now' && (
                <div className="dev-lines">
                  <div className="dev-line">
                    <span className="dev-ln">01</span>
                    <span>
                      <span className="dev-key">location:</span> Semarang, ID (UTC+7)
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="dev-key">active:</span> {profile.nowSummary}
                    </span>
                  </div>
                </div>
              )}

              {consoleTab === 'stack' && (
                <div className="dev-lines">
                  <div className="dev-line">
                    <span className="dev-ln">01</span>
                    <span>
                      <span className="dev-key">frontend:</span> React, Next.js, TypeScript, Vite, PWA
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="dev-key">backend:</span> Supabase (Auth, RLS, Realtime), PostgreSQL, MariaDB
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">03</span>
                    <span>
                      <span className="dev-key">security:</span> Linux / WSL, XSS, SQLi, IDOR, MikroTik, CTF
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
                        <span className="dev-key">mail:</span> {profile.email}
                      </span>
                      <button type="button" className="dev-copy-btn" onClick={handleCopyEmail}>
                        {copiedEmail ? <Check size={11} strokeWidth={2} /> : <Copy size={11} strokeWidth={1.75} />}
                        <span>{copiedEmail ? 'copied' : 'copy'}</span>
                      </button>
                    </span>
                  </div>
                  <div className="dev-line">
                    <span className="dev-ln">02</span>
                    <span>
                      <span className="dev-key">orcid:</span> {profile.socials.orcidId}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="dossier-card reveal reveal-d2" aria-label="Profile overview">
          <div className="dossier-head">
            <span>profile.json · {profile.handle}</span>
            <span className="dossier-head-status">UNNES · CS</span>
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
