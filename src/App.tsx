import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOCUS_ACCENTS, FocusFilter, PROJECTS } from './data/ztechverseData';
import { CustomCursor } from './components/CustomCursor';
import { NavigationHUD } from './components/NavigationHUD';
import { HeroSection } from './components/HeroSection';
import { SystemsExhibitionSection } from './components/SystemsExhibitionSection';
import {
  SimulatorsStageSection,
  SystemInspectorDrawer,
} from './components/SimulatorsStageSection';
import { ExperienceAndCredentialsSection } from './components/ExperienceAndCredentialsSection';
import { StackAndTerminalSection } from './components/StackAndTerminalSection';
import { ServicesAndWritingSection } from './components/ServicesAndWritingSection';
import { PortalAndFooterSection } from './components/PortalAndFooterSection';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'systems',
  'simulators',
  'experience',
  'stack',
  'services',
  'writing',
  'contact',
];

export const App: React.FC = () => {
  const [activeFocus, setActiveFocus] = useState<FocusFilter>('All');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [xray, setXray] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const accentHex = FOCUS_ACCENTS[activeFocus].hex;

  const inspectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === inspectedProjectId) || null,
    [inspectedProjectId]
  );

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-primary', accentHex);
  }, [accentHex]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.12,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const handleScrollMetrics = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(progress);

      const viewportMid = window.scrollY + window.innerHeight * 0.36;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= viewportMid) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollMetrics, { passive: true });
    handleScrollMetrics();

    if (window.location.hash) {
      const hashEl = document.getElementById(window.location.hash.slice(1));
      if (hashEl) {
        setTimeout(() => hashEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), 80);
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScrollMetrics);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -63 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      <NavigationHUD
        activeFocus={activeFocus}
        onSelectFocus={setActiveFocus}
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        onNavigateSection={navigateToSection}
        onInspectProject={setInspectedProjectId}
        xray={xray}
        onToggleXray={() => setXray((v) => !v)}
        commandOpen={commandOpen}
        setCommandOpen={setCommandOpen}
      />

      <main>
        <HeroSection
          activeFocus={activeFocus}
          onSelectFocus={setActiveFocus}
          onNavigateSection={navigateToSection}
          onInspectProject={setInspectedProjectId}
        />

        <SystemsExhibitionSection
          activeFocus={activeFocus}
          onSelectFocus={setActiveFocus}
          accentHex={accentHex}
          xray={xray}
          onInspectProject={setInspectedProjectId}
        />

        <SimulatorsStageSection
          accentHex={accentHex}
          onInspectProject={setInspectedProjectId}
        />

        <ExperienceAndCredentialsSection />

        <StackAndTerminalSection
          accentHex={accentHex}
          onInspectProject={setInspectedProjectId}
          onSelectFocus={setActiveFocus}
          onNavigateSection={navigateToSection}
          onToggleXray={() => setXray((v) => !v)}
        />

        <ServicesAndWritingSection accentHex={accentHex} />

        <PortalAndFooterSection
          accentHex={accentHex}
          activeFocus={activeFocus}
          onSelectFocus={setActiveFocus}
          onNavigateSection={navigateToSection}
        />
      </main>

      <SystemInspectorDrawer
        project={inspectedProject}
        onClose={() => setInspectedProjectId(null)}
        accentHex={accentHex}
      />
    </>
  );
};

export default App;
