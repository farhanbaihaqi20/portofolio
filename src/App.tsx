import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificatesSection } from './components/CertificatesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroDossier } from './components/HeroDossier';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectWorkbenchModal } from './components/ProjectWorkbenchModal';
import { TerminalToast } from './components/TerminalToast';
import { TopBar } from './components/TopBar';
import type { CertificateItem, ProjectItem } from './content/types';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { THEME_LABELS, useTheme, type ThemeMode } from './hooks/useTheme';

const TRACKED_SECTIONS = ['projects', 'credentials', 'experience', 'about', 'contact'];

export default function App() {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; kind: 'info' | 'success'; id: number } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [inspectedProject, setInspectedProject] = useState<{
    project: ProjectItem;
    initialTab: 'live' | 'spec';
  } | null>(null);

  const [lightboxState, setLightboxState] = useState<{
    items: CertificateItem[];
    index: number;
  } | null>(null);

  const notify = useCallback((message: string, kind: 'info' | 'success' = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ message, kind, id: Date.now() });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    const order: ThemeMode[] = ['charcoal', 'dimmed', 'paper'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    toggleTheme();
    notify(`theme -> ${THEME_LABELS[next].name.toLowerCase()}`, 'info');
  }, [theme, toggleTheme, notify]);

  const handleSetTheme = useCallback(
    (next: ThemeMode) => {
      setTheme(next);
      notify(`theme -> ${THEME_LABELS[next].name.toLowerCase()}`, 'info');
    },
    [setTheme, notify],
  );

  const openPalette = useCallback(() => setPaletteOpen((prev) => !prev), []);
  useKeyboardShortcuts({ onOpenPalette: openPalette, onToggleTheme: handleToggleTheme });

  useEffect(() => {
    let rafId = 0;
    const updateActiveSection = () => {
      rafId = 0;
      const offset = 150;
      let current = '';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = TRACKED_SECTIONS[TRACKED_SECTIONS.length - 1];
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleInspectProject = useCallback((project: ProjectItem, initialTab: 'live' | 'spec') => {
    setInspectedProject({ project, initialTab });
  }, []);

  const handleInspectCertificate = useCallback((index: number, list: CertificateItem[]) => {
    setLightboxState({ items: list, index });
  }, []);

  return (
    <>
      <TopBar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <HeroDossier onNotify={notify} />
        <ProjectsSection onInspectProject={handleInspectProject} onNotify={notify} />
        <CertificatesSection onInspectCertificate={handleInspectCertificate} onNotify={notify} />
        <ExperienceSection />
        <AboutSection onNotify={notify} />
        <ContactFooter theme={theme} onNotify={notify} />
      </main>

      {inspectedProject && (
        <ProjectWorkbenchModal
          project={inspectedProject.project}
          initialTab={inspectedProject.initialTab}
          onClose={() => setInspectedProject(null)}
        />
      )}

      {lightboxState && (
        <CertificateLightbox
          items={lightboxState.items}
          currentIndex={lightboxState.index}
          onChangeIndex={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onClose={() => setLightboxState(null)}
        />
      )}

      {paletteOpen && (
        <CommandPalette
          theme={theme}
          onSetTheme={handleSetTheme}
          onInspectProject={handleInspectProject}
          onInspectCertificate={handleInspectCertificate}
          onNotify={notify}
          onClose={() => setPaletteOpen(false)}
        />
      )}

      <TerminalToast key={toast?.id ?? 'idle'} message={toast?.message ?? null} kind={toast?.kind} />
    </>
  );
}
