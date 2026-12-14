import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactAndReferencesSection } from './components/ContactAndReferencesSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { CvPdfModal, ProjectModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { QaLifecycleSection } from './components/QaLifecycleSection';
import { SkillsSection } from './components/SkillsSection';
import { type ProjectItem } from './data/cvData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar onOpenCvModal={() => setCvModalOpen(true)} />

        <main className="flex-1">
          <HeroSection />
          <QaLifecycleSection />
          <ExperienceSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <EducationSection />
          <ContactAndReferencesSection />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <CvPdfModal
          open={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
