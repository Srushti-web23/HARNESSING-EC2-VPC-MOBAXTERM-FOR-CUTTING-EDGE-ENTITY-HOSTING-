import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactStats } from './components/ImpactStats';
import { AreasOfService } from './components/AreasOfService';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutSection } from './components/AboutSection';
import { UpcomingEvents } from './components/UpcomingEvents';
import { MeetLeaders } from './components/MeetLeaders';
import { GetInvolvedCTA } from './components/GetInvolvedCTA';
import { OurImpact } from './components/OurImpact';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { NewsSection } from './components/NewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  DonateModal,
  ProjectModal,
  EventModal,
  MemberModal,
  ActionModal,
  NewsModal
} from './components/Modals';

import { Project, EventItem, Leader, NewsItem } from './data/content';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isDonateOpen, setIsDonateOpen] = useState<boolean>(false);

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [isFullRosterOpen, setIsFullRosterOpen] = useState<boolean>(false);
  const [actionModalType, setActionModalType] = useState<'member' | 'volunteer' | 'partner' | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'events', 'members', 'impact', 'gallery', 'news', 'get-involved', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExploreProjects = () => {
    const projElem = document.getElementById('projects');
    if (projElem) projElem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGetInvolved = () => {
    const giElem = document.getElementById('get-involved');
    if (giElem) giElem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-rotary-gold selection:text-slate-950">

      {/* Sticky Header Navbar */}
      <Navbar
        activeSection={activeSection}
        onOpenDonate={() => setIsDonateOpen(true)}
      />

      {/* Main Page Layout */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreProjects={handleExploreProjects}
          onGetInvolved={handleGetInvolved}
        />

        {/* 2. Floating Impact Statistics Bar */}
        <ImpactStats />

        {/* 3. Our Areas of Service */}
        <AreasOfService />

        {/* 4. Featured Projects */}
        <FeaturedProjects
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        {/* 5. About / Club Introduction */}
        <AboutSection
          onOpenStoryModal={() => setIsFullRosterOpen(true)}
        />

        {/* 6. Upcoming Events */}
        <UpcomingEvents
          onSelectEvent={(evt) => setSelectedEvent(evt)}
        />

        {/* 7. Meet Our Leaders */}
        <MeetLeaders
          onSelectLeader={(ldr) => setSelectedLeader(ldr)}
          onOpenAllMembersModal={() => setIsFullRosterOpen(true)}
        />

        {/* 8. Be a Part of the Change (CTA) */}
        <GetInvolvedCTA
          onOpenActionModal={(type) => setActionModalType(type)}
        />

        {/* 9. Our Impact in Numbers */}
        <OurImpact />

        {/* 10. Photo Gallery */}
        <Gallery />

        {/* 11. Testimonials */}
        <Testimonials />

        {/* 12. News & Updates */}
        <NewsSection
          onSelectNews={(article) => setSelectedNews(article)}
        />

        {/* 13. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenDonate={() => setIsDonateOpen(true)}
        onGetInvolved={handleGetInvolved}
      />

      {/* Interactive Modals */}
      <DonateModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <MemberModal
        leader={selectedLeader}
        isFullRoster={isFullRosterOpen}
        onClose={() => {
          setSelectedLeader(null);
          setIsFullRosterOpen(false);
        }}
      />

      <ActionModal
        type={actionModalType}
        onClose={() => setActionModalType(null)}
      />

      <NewsModal
        news={selectedNews}
        onClose={() => setSelectedNews(null)}
      />

    </div>
  );
}

export default App;
