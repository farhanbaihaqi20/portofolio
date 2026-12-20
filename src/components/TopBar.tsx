import { useEffect, useRef } from 'react';
import { Command, Contrast, FileText, Moon, Search, Sun } from 'lucide-react';
import { profile } from '../content/profile';
import { useLiveClock } from '../hooks/useLiveClock';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { THEME_LABELS, type ThemeMode } from '../hooks/useTheme';

interface TopBarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenCv: () => void;
}

const NAV_ITEMS = [
  { id: 'projects', idx: '01', label: 'Projects', shortLabel: 'projects' },
  { id: 'credentials', idx: '02', label: 'Certificates', shortLabel: 'certs' },
  { id: 'experience', idx: '03', label: 'Experience', shortLabel: 'log' },
  { id: 'about', idx: '04', label: 'Profile', shortLabel: 'stack' },
  { id: 'contact', idx: '05', label: 'Contact', shortLabel: 'ping' },
];

export function TopBar({ activeSection, theme, onToggleTheme, onOpenPalette, onOpenCv }: TopBarProps) {
  const clock = useLiveClock(profile.timezone);
  const progress = useScrollProgress();
  const isCvOpen = activeSection === 'cv';
  const mobileSubnavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!activeSection || isCvOpen) return;
    const container = mobileSubnavRef.current;
    if (!container) return;
    if (container.scrollWidth <= container.clientWidth + 1) return;
    const activePill = container.querySelector<HTMLElement>('.mobile-nav-pill.is-active');
    if (!activePill) return;

    const pillLeft = activePill.offsetLeft;
    const pillRight = pillLeft + activePill.offsetWidth;
    const viewLeft = container.scrollLeft;
    const viewRight = viewLeft + container.clientWidth;

    // Update only the horizontal strip's scrollLeft without calling scrollIntoView(),
    // which interrupts window smooth scrolling on iOS Safari and mobile browsers.
    if (pillLeft < viewLeft || pillRight > viewRight) {
      const targetLeft = pillLeft - (container.clientWidth - activePill.offsetWidth) / 2;
      container.scrollLeft = Math.max(0, targetLeft);
    }
  }, [activeSection, isCvOpen]);

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="brand-mark" aria-label={`${profile.name}, back to top`}>
          <span className="brand-monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="brand-path">
            <span className="brand-tilde">~/</span>farhan<span className="brand-caret" aria-hidden="true">_</span>
          </span>
        </a>

        <nav className="topbar-nav" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              <span className="nav-link-idx">{item.idx}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="topbar-controls">
          <span className="clock-pill" title="Local time in Semarang, Indonesia">
            <span>SMG</span>
            <span>{clock || 'WIB'}</span>
          </span>

          <button
            type="button"
            className={`util-btn cv-topbar-btn${isCvOpen ? ' is-active' : ''}`}
            onClick={onOpenCv}
            aria-label="Open live CV viewer (EN / ID)"
            title="View & Download CV (EN / ID)"
          >
            <FileText size={13} strokeWidth={1.75} />
            <span>CV</span>
          </button>

          <button
            type="button"
            className="util-btn theme-btn"
            onClick={onToggleTheme}
            aria-label={`Theme: ${THEME_LABELS[theme].name}. Click to switch theme`}
            title={`Theme: ${THEME_LABELS[theme].name} — Press T to cycle (Obsidian / Dimmed / Paper)`}
          >
            <span className="theme-icon-spin" key={theme}>
              {theme === 'paper' ? (
                <Sun size={13} strokeWidth={1.75} />
              ) : theme === 'dimmed' ? (
                <Contrast size={13} strokeWidth={1.75} />
              ) : (
                <Moon size={13} strokeWidth={1.75} />
              )}
            </span>
            <span className="theme-label-desktop">{THEME_LABELS[theme].short}</span>
          </button>

          <button
            type="button"
            className="util-btn palette-trigger-btn"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Quick Jump (Ctrl+K)"
          >
            <Command size={13} strokeWidth={1.75} className="palette-icon-desktop" />
            <Search size={13} strokeWidth={1.75} className="palette-icon-mobile" />
            <span className="kbd-hint">Ctrl+K</span>
            <span className="palette-label-mobile">jump</span>
          </button>
        </div>
      </div>

      {!isCvOpen && (
        <nav className="mobile-subnav" aria-label="Mobile section navigation" ref={mobileSubnavRef}>
          <div className="container mobile-subnav-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-pill${activeSection === item.id ? ' is-active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                <span className="mobile-nav-idx">{item.idx}</span>
                <span>{item.shortLabel}</span>
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
