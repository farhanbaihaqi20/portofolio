import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  Contrast,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { certificates, projects } from '../content';
import { profile } from '../content/profile';
import type { CertificateItem, CvLang, ProjectItem } from '../content/types';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { THEME_LABELS, type ThemeMode } from '../hooks/useTheme';

interface CommandPaletteProps {
  theme: ThemeMode;
  onSetTheme: (next: ThemeMode) => void;
  onInspectProject: (project: ProjectItem, tab: 'live' | 'spec') => void;
  onInspectCertificate: (index: number, list: CertificateItem[]) => void;
  onOpenCv: (lang?: CvLang) => void;
  onNotify?: (message: string, kind?: 'info' | 'success') => void;
  onClose: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  keywords: string;
  icon: ReactNode;
  active?: boolean;
  run: () => void;
}

export function CommandPalette({
  theme,
  onSetTheme,
  onInspectProject,
  onInspectCertificate,
  onOpenCv,
  onNotify,
  onClose,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const shellRef = useDialogFocus<HTMLDivElement>();

  const actions = useMemo<PaletteAction[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    const items: PaletteAction[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Projects',
        hint: '#projects',
        keywords: 'projects work portfolio live repo',
        icon: <ArrowRight size={13} strokeWidth={1.75} />,
        run: () => jumpTo('#projects'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigation',
        label: 'Jump to Certificates & Credentials',
        hint: '#credentials',
        keywords: 'certificates credentials awards verified',
        icon: <ArrowRight size={13} strokeWidth={1.75} />,
        run: () => jumpTo('#credentials'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Jump to Experience (git log)',
        hint: '#experience',
        keywords: 'experience internship cisco codelines git log',
        icon: <ArrowRight size={13} strokeWidth={1.75} />,
        run: () => jumpTo('#experience'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Jump to README & Tech Stack',
        hint: '#about',
        keywords: 'about profile bio readme skills toolkit stack',
        icon: <ArrowRight size={13} strokeWidth={1.75} />,
        run: () => jumpTo('#about'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        keywords: 'contact email github linkedin ping',
        icon: <ArrowRight size={13} strokeWidth={1.75} />,
        run: () => jumpTo('#contact'),
      },
      {
        id: 'cv-view-en',
        group: 'CV / Resume',
        label: 'Open Live CV (English)',
        hint: '#/cv?lang=en',
        keywords: 'cv resume english eng pdf view live',
        icon: <FileText size={13} strokeWidth={1.75} />,
        run: () => {
          onOpenCv('en');
          onClose();
        },
      },
      {
        id: 'cv-view-id',
        group: 'CV / Resume',
        label: 'Open Live CV (Bahasa Indonesia)',
        hint: '#/cv?lang=id',
        keywords: 'cv resume indonesia indo id pdf view live',
        icon: <FileText size={13} strokeWidth={1.75} />,
        run: () => {
          onOpenCv('id');
          onClose();
        },
      },
      ...(profile.cvFiles
        ? [
            {
              id: 'cv-dl-en',
              group: 'CV / Resume',
              label: 'Download CV (EN PDF)',
              hint: 'download',
              keywords: 'download cv resume english pdf',
              icon: <Download size={13} strokeWidth={1.75} />,
              run: () => {
                const a = document.createElement('a');
                a.href = profile.cvFiles!.en;
                a.download = 'Farhan-Baihaqi-CV-EN.pdf';
                a.click();
                onNotify?.('downloading Farhan-Baihaqi-CV-EN.pdf', 'info');
                onClose();
              },
            },
            {
              id: 'cv-dl-id',
              group: 'CV / Resume',
              label: 'Download CV (ID PDF)',
              hint: 'download',
              keywords: 'download cv resume indonesia pdf',
              icon: <Download size={13} strokeWidth={1.75} />,
              run: () => {
                const a = document.createElement('a');
                a.href = profile.cvFiles!.id;
                a.download = 'Farhan-Baihaqi-CV-ID.pdf';
                a.click();
                onNotify?.('downloading Farhan-Baihaqi-CV-ID.pdf', 'info');
                onClose();
              },
            },
          ]
        : []),
      {
        id: 'theme-charcoal',
        group: 'Theme',
        label: 'Theme: Obsidian (Dark)',
        hint: theme === 'charcoal' ? 'active' : 'switch',
        keywords: 'theme dark obsidian charcoal default',
        icon: <Moon size={13} strokeWidth={1.75} />,
        active: theme === 'charcoal',
        run: () => {
          onSetTheme('charcoal');
          onClose();
        },
      },
      {
        id: 'theme-dimmed',
        group: 'Theme',
        label: 'Theme: Dimmed (GitHub Slate)',
        hint: theme === 'dimmed' ? 'active' : 'switch',
        keywords: 'theme dark dimmed github slate soft',
        icon: <Contrast size={13} strokeWidth={1.75} />,
        active: theme === 'dimmed',
        run: () => {
          onSetTheme('dimmed');
          onClose();
        },
      },
      {
        id: 'theme-paper',
        group: 'Theme',
        label: 'Theme: Paper (Daylight Docs)',
        hint: theme === 'paper' ? 'active' : 'switch',
        keywords: 'theme light paper daylight docs',
        icon: <Sun size={13} strokeWidth={1.75} />,
        active: theme === 'paper',
        run: () => {
          onSetTheme('paper');
          onClose();
        },
      },
      {
        id: 'util-github',
        group: 'Quick Actions',
        label: `Open GitHub (@${profile.handle})`,
        hint: 'External',
        keywords: 'github profile repos open external',
        icon: <ExternalLink size={13} strokeWidth={1.75} />,
        run: () => {
          window.open(profile.socials.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'util-email',
        group: 'Quick Actions',
        label: `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        keywords: 'copy email mail address',
        icon: <Copy size={13} strokeWidth={1.75} />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onNotify?.(`copied ${profile.email}`, 'success');
          } catch {
            onNotify?.('clipboard unavailable — select the address manually', 'info');
          }
          onClose();
        },
      },
      ...projects.map((p) => ({
        id: `prj-${p.id}`,
        group: 'Repositories',
        label: `${p.code} · ${p.title}`,
        hint:
          p.embedMode === 'iframe'
            ? 'Live Embed'
            : p.embedMode === 'interactive-preview'
              ? 'App Preview'
              : 'Case Study',
        keywords: `${p.title} ${p.stack.join(' ')} ${p.role}`,
        icon: <BookMarked size={13} strokeWidth={1.75} />,
        run: () => {
          onClose();
          onInspectProject(
            p,
            p.embedMode === 'iframe' || p.embedMode === 'interactive-preview' ? 'live' : 'spec',
          );
        },
      })),
      ...certificates.map((c, idx) => ({
        id: `cert-${c.id}`,
        group: 'Certificates',
        label: c.title,
        hint: c.issuer,
        keywords: `${c.title} ${c.issuer} ${c.category} ${c.credentialId ?? ''}`,
        icon: <Award size={13} strokeWidth={1.75} />,
        run: () => {
          onClose();
          onInspectCertificate(idx, certificates);
        },
      })),
    ];

    return items;
  }, [theme, onSetTheme, onInspectProject, onInspectCertificate, onOpenCv, onNotify, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const selected = document.getElementById(`palette-opt-${selectedIndex}`);
    selected?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, selectedIndex, onClose]);

  const groups = useMemo(() => {
    const map = new Map<string, { item: PaletteAction; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div
      className="modal-backdrop is-palette"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="palette-shell" ref={shellRef} tabIndex={-1}>
        <div className="palette-input-row">
          <Search size={15} strokeWidth={1.75} style={{ color: 'var(--accent-signal)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered[selectedIndex] ? `palette-opt-${selectedIndex}` : undefined
            }
            data-autofocus
            placeholder="Search repos, themes, certificates…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="util-btn" onClick={onClose} aria-label="Close palette">
            <X size={13} strokeWidth={1.75} />
          </button>
        </div>

        <div className="palette-list" id="palette-list" role="listbox" aria-label="Commands">
          {groups.length === 0 ? (
            <div className="palette-empty">
              No matching commands for “{query}”.
            </div>
          ) : (
            groups.map(([groupName, entries]) => (
              <div key={groupName} role="group" aria-label={groupName}>
                <div className="palette-group-header">
                  <span>{groupName}</span>
                  <span className="palette-group-count">{entries.length}</span>
                </div>
                {entries.map(({ item, flatIndex }) => (
                  <button
                    key={item.id}
                    type="button"
                    id={`palette-opt-${flatIndex}`}
                    role="option"
                    aria-selected={flatIndex === selectedIndex}
                    tabIndex={-1}
                    className={`palette-item${flatIndex === selectedIndex ? ' is-selected' : ''}${item.active ? ' is-active-theme' : ''}`}
                    onMouseEnter={() => setSelectedIndex(flatIndex)}
                    onClick={item.run}
                  >
                    <span className="palette-item-left">
                      <span className="palette-item-icon" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span className={`palette-item-hint${item.active ? ' is-active' : ''}`}>
                      {item.hint}
                    </span>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="palette-footer">
          <div className="palette-footer-keys">
            <span>
              <kbd className="kbd-cap">↑↓</kbd> navigate
            </span>
            <span>
              <kbd className="kbd-cap">↵</kbd> select
            </span>
            <span>
              <kbd className="kbd-cap">esc</kbd> close
            </span>
          </div>
          <span className="palette-footer-theme">theme: {THEME_LABELS[theme].name.toLowerCase()}</span>
        </div>
      </div>
    </div>
  );
}
