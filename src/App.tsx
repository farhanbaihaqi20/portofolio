import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificatesSection } from './components/CertificatesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { CvPage } from './components/CvPage';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroDossier } from './components/HeroDossier';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectWorkbenchModal } from './components/ProjectWorkbenchModal';
import { TerminalToast } from './components/TerminalToast';
import { TopBar } from './components/TopBar';
import type { CertificateItem, CvLang, ProjectItem } from './content/types';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { THEME_LABELS, useTheme, type ThemeMode } from './hooks/useTheme';

const TRACKED_SECTIONS = ['projects', 'credentials', 'experience', 'about', 'contact'];

function parseCvRoute(hash: string): { isCv: boolean; lang: CvLang } {
  const normalized = hash.toLowerCase();
  if (normalized.startsWith('#/cv') || normalized === '#cv') {
    const queryIdx = normalized.indexOf('?');
    if (queryIdx !== -1) {
      const params = new URLSearchParams(normalized.slice(queryIdx + 1));
      const langParam = params.get('lang');
      if (langParam === 'id') return { isCv: true, lang: 'id' };
    }
    return { isCv: true, lang: 'en' };
  }
  return { isCv: false, lang: 'en' };
}

export default function App() {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [cvRoute, setCvRoute] = useState<{ isCv: boolean; lang: CvLang }>(() =>
    typeof window !== 'undefined' ? parseCvRoute(window.location.hash) : { isCv: false, lang: 'en' },
  );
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

  useEffect(() => {
    const syncRoute = () => {
      setCvRoute(parseCvRoute(window.location.hash));
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const handleOpenCv = useCallback((lang: CvLang = 'en') => {
    const targetHash = `#/cv?lang=${lang}`;
    window.location.hash = targetHash;
    setCvRoute({ isCv: true, lang });
  }, []);

  const handleChangeCvLang = useCallback(
    (nextLang: CvLang) => {
      window.history.replaceState(null, '', `#/cv?lang=${nextLang}`);
      setCvRoute({ isCv: true, lang: nextLang });
      notify(`cv lang -> ${nextLang.toUpperCase()}`, 'info');
    },
    [notify],
  );

  const handleCloseCv = useCallback(() => {
    window.location.hash = '';
    setCvRoute((prev) => ({ ...prev, isCv: false }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (!cvRoute.isCv || paletteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseCv();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cvRoute.isCv, paletteOpen, handleCloseCv]);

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
    if (cvRoute.isCv) return;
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
  }, [cvRoute.isCv]);

  const handleInspectProject = useCallback((project: ProjectItem, initialTab: 'live' | 'spec') => {
    setInspectedProject({ project, initialTab });
  }, []);

  const handleInspectCertificate = useCallback((index: number, list: CertificateItem[]) => {
    setLightboxState({ items: list, index });
  }, []);

  return (
    <>
      <TopBar
        activeSection={cvRoute.isCv ? 'cv' : activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenCv={() => handleOpenCv(cvRoute.isCv ? cvRoute.lang : 'en')}
      />

      {cvRoute.isCv ? (
        <CvPage
          lang={cvRoute.lang}
          onChangeLang={handleChangeCvLang}
          onBack={handleCloseCv}
          onNotify={notify}
        />
      ) : (
        <main>
          <HeroDossier onNotify={notify} onOpenCv={handleOpenCv} />
          <ProjectsSection onInspectProject={handleInspectProject} onNotify={notify} />
          <CertificatesSection onInspectCertificate={handleInspectCertificate} onNotify={notify} />
          <ExperienceSection />
          <AboutSection onNotify={notify} />
          <ContactFooter theme={theme} onNotify={notify} onOpenCv={handleOpenCv} />
        </main>
      )}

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
          onOpenCv={handleOpenCv}
          onNotify={notify}
          onClose={() => setPaletteOpen(false)}
        />
      )}

      <TerminalToast
        key={toast?.id ?? 'idle'}
        message={toast?.message ?? null}
        kind={toast?.kind}
        liftMobile={cvRoute.isCv}
      />
    </>
  );
}
