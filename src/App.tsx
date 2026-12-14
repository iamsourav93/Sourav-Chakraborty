import { useState } from 'react';
import { ContactAndReferencesSection } from './components/ContactAndReferencesSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { CvPdfModal, ProjectModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { type ProjectItem } from './data/cvData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenCvModal={() => setCvModalOpen(true)} />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <EducationSection />
        <ContactAndReferencesSection onOpenCvModal={() => setCvModalOpen(true)} />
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
  );
}

export default App;
