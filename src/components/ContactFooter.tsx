import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react';
import { profile } from '../content/profile';
import type { CvLang } from '../content/types';
import { THEME_LABELS, type ThemeMode } from '../hooks/useTheme';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
  onOpenCv?: (lang?: CvLang) => void;
}

interface SiteFooterProps {
  theme: ThemeMode;
}

export function ContactSection({ onNotify, onOpenCv }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      onNotify?.(`copied ${profile.email}`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify?.('clipboard unavailable — select the address manually', 'info');
    }
  };

  const channels = [
    {
      code: 'CH-01',
      name: 'GitHub',
      handle: `github.com/${profile.handle}`,
      note: 'Repositories, source code & commit history',
      href: profile.socials.github,
    },
    {
      code: 'CH-02',
      name: 'LinkedIn',
      handle: `in/${profile.handle}`,
      note: 'Internships, work inquiries & direct messaging',
      href: profile.socials.linkedin,
    },
    ...(profile.socials.orcid
      ? [
          {
            code: 'CH-03',
            name: 'ORCID',
            handle: profile.socials.orcidId ?? '',
            note: 'Academic identity & HCI research record',
            href: profile.socials.orcid,
          },
        ]
      : []),
    {
      code: 'CH-04',
      name: 'Instagram',
      handle: profile.socials.instagramHandle,
      note: 'Campus updates & informal contact',
      href: profile.socials.instagram,
    },
  ];

  return (
    <section id="contact" className="contact-section">
        <div className="container">
          <Reveal>
            <header className="section-header">
              <span className="section-index" aria-hidden="true">
                05
              </span>
              <div className="section-title-group">
                <span className="section-kicker">~/contact · direct channels</span>
                <h2 className="section-title">Get in Touch</h2>
              </div>
              <div className="section-meta">SEMARANG · UTC+7 (WIB)</div>
            </header>
          </Reveal>

          <Reveal delay={60}>
            <div className="dispatch-sheet dev-frame">
              <div className="file-header-bar">
                <span className="file-header-path">
                  <span className="dossier-file-dot" aria-hidden="true" />
                  contact.dispatch
                </span>
                <span className="file-header-meta">WIB · UTC+7 · RESPONSE &lt;24H</span>
              </div>
              <div className="dispatch-primary">
                <div className="dispatch-info">
                  <div className="dispatch-status">
                    <span className="status-dot is-live" aria-hidden="true" />
                    <span>{profile.availability}</span>
                  </div>
                  <h3 className="dispatch-title">Direct Email</h3>
                  <p className="dispatch-note">
                    Best way to reach me about internships, web or security collaborations, or
                    anything shown on this site.
                  </p>
                </div>

                <div className="dispatch-email-box">
                  <div className="dispatch-email-label">$ echo email | pbcopy</div>
                  <a href={`mailto:${profile.email}`} className="dispatch-email-addr">
                    {profile.email}
                  </a>
                  <div className="dispatch-email-actions">
                    <button type="button" className="btn-primary btn-sm" onClick={handleCopyEmail}>
                      {copiedEmail ? (
                        <Check size={13} strokeWidth={2} />
                      ) : (
                        <Copy size={13} strokeWidth={1.75} />
                      )}
                      <span>{copiedEmail ? 'Address Copied' : 'Copy Address'}</span>
                    </button>
                    <a href={`mailto:${profile.email}`} className="btn-secondary btn-sm">
                      <Mail size={13} strokeWidth={1.75} />
                      <span>Send Email</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                  </div>

                  {profile.cvFiles && (
                    <div className="dispatch-cv-strip">
                      <button
                        type="button"
                        className="inline-link font-mono"
                        onClick={() => onOpenCv?.('en')}
                      >
                        <FileText size={12} strokeWidth={1.75} />
                        <span>View CV (EN / ID)</span>
                      </button>
                      <span className="dispatch-cv-sep" aria-hidden="true">·</span>
                      <a
                        href={profile.cvFiles.en}
                        download="Farhan-Baihaqi-CV-EN.pdf"
                        className="dispatch-cv-dl font-mono"
                        onClick={() => onNotify?.('downloading Farhan-Baihaqi-CV-EN.pdf', 'info')}
                      >
                        <Download size={11} strokeWidth={1.75} />
                        <span>EN.pdf</span>
                      </a>
                      <a
                        href={profile.cvFiles.id}
                        download="Farhan-Baihaqi-CV-ID.pdf"
                        className="dispatch-cv-dl font-mono"
                        onClick={() => onNotify?.('downloading Farhan-Baihaqi-CV-ID.pdf', 'info')}
                      >
                        <Download size={11} strokeWidth={1.75} />
                        <span>ID.pdf</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="channel-grid">
                {channels.map((ch) => (
                  <a
                    key={ch.code}
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-tile"
                  >
                    <div className="channel-tile-top">
                      <span className="channel-code">{ch.code}</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} className="channel-arrow" />
                    </div>
                    <div className="channel-name">{ch.name}</div>
                    <div className="channel-handle">{ch.handle}</div>
                    <p className="channel-note">{ch.note}</p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
    </section>
  );
}

export function SiteFooter({ theme }: SiteFooterProps) {
  return (
    <footer className="footer statusbar-footer">
        <div className="container footer-inner">
          <div className="statusbar-left">
            <span className="statusbar-mode">NORMAL</span>
            <span className="statusbar-branch">main*</span>
            <span className="statusbar-sep">·</span>
            <span>{profile.handle}</span>
            <span className="statusbar-sep">·</span>
            <span className="statusbar-theme">{THEME_LABELS[theme].name.toLowerCase()}</span>
            <span className="statusbar-sep">·</span>
            <span>UTF-8</span>
          </div>

          <div className="statusbar-keys" aria-label="Keyboard shortcuts">
            <span>
              <kbd className="kbd-cap">/</kbd> search
            </span>
            <span>
              <kbd className="kbd-cap">T</kbd> theme
            </span>
            <span>
              <kbd className="kbd-cap">Esc</kbd> close
            </span>
          </div>

          <a href="#top" className="btn-ghost btn-sm" style={{ padding: '0.25rem 0.5rem' }}>
            <ArrowUp size={13} strokeWidth={1.75} />
            <span>Top</span>
          </a>
        </div>
    </footer>
  );
}
