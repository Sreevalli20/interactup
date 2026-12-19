import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemMapSection } from './components/EcosystemMapSection';
import { InitiativesSection } from './components/InitiativesSection';
import { LiveProjectsSection } from './components/LiveProjectsSection';
import { SpeakerBoothSection } from './components/SpeakerBoothSection';
import { FindYourCircleSection } from './components/FindYourCircleSection';
import { GrowthToolsSection } from './components/GrowthToolsSection';
import { EventsSection } from './components/EventsSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = [
  'home',
  'about',
  'ecosystem',
  'initiatives',
  'live-projects',
  'speaker-booth',
  'find-circle',
  'growth-tools',
  'events',
  'community',
  'partnerships',
  'leadership',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedInitiativeId, setSelectedInitiativeId] = useState<string | null>(
    null
  );
  const [prefilledTrack, setPrefilledTrack] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleInspectInitiative = useCallback(
    (initiativeId: string) => {
      setSelectedInitiativeId(initiativeId);
      navigateTo('initiatives');
    },
    [navigateTo]
  );

  const handleStartPartnershipEnquiry = useCallback(
    (trackTitle: string) => {
      setPrefilledTrack(trackTitle);
      navigateTo('contact');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen w-full bg-[#050811] text-[#f1f5f9]">
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <main>
        <HeroSection
          onExploreEcosystem={() => navigateTo('ecosystem')}
          onFindCircle={() => navigateTo('find-circle')}
          onDiscoverLiveProjects={() => navigateTo('live-projects')}
        />

        <EcosystemMapSection onNavigate={navigateTo} />

        <InitiativesSection
          externalSelectedId={selectedInitiativeId}
          onClearExternalSelected={() => setSelectedInitiativeId(null)}
          onNavigateToSection={navigateTo}
        />

        <LiveProjectsSection
          onEnquireCorporate={handleStartPartnershipEnquiry}
        />

        <SpeakerBoothSection />

        <FindYourCircleSection
          onInspectInitiative={handleInspectInitiative}
        />

        <GrowthToolsSection />

        <EventsSection />

        <PartnershipsSection
          onStartPartnershipEnquiry={handleStartPartnershipEnquiry}
        />

        <LeadershipSection />

        <ContactSection prefilledTrack={prefilledTrack} />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
