import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificatesSection } from './components/CertificatesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroDossier } from './components/HeroDossier';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectWorkbenchModal } from './components/ProjectWorkbenchModal';
import { TopBar } from './components/TopBar';
import type { CertificateItem, ProjectItem } from './content/types';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useTheme } from './hooks/useTheme';

const TRACKED_SECTIONS = ['projects', 'credentials', 'experience', 'about', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('projects');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [inspectedProject, setInspectedProject] = useState<{
    project: ProjectItem;
    initialTab: 'live' | 'spec';
  } | null>(null);

  const [lightboxState, setLightboxState] = useState<{
    items: CertificateItem[];
    index: number;
  } | null>(null);

  const openPalette = useCallback(() => setPaletteOpen((prev) => !prev), []);
  useKeyboardShortcuts({ onOpenPalette: openPalette, onToggleTheme: toggleTheme });

  useEffect(() => {
    let rafId = 0;
    const updateActiveSection = () => {
      rafId = 0;
      const offset = 130;
      let current = TRACKED_SECTIONS[0];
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
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <HeroDossier />
        <ProjectsSection onInspectProject={handleInspectProject} />
        <CertificatesSection onInspectCertificate={handleInspectCertificate} />
        <ExperienceSection />
        <AboutSection />
        <ContactFooter theme={theme} />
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
          onToggleTheme={toggleTheme}
          onInspectProject={handleInspectProject}
          onInspectCertificate={handleInspectCertificate}
          onClose={() => setPaletteOpen(false)}
        />
      )}
    </>
  );
}
