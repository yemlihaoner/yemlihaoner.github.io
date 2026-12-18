import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  const [selectedSkill, setSelectedSkill] = useState('Python');

  const handleJumpToSkill = (skill: string) => {
    setSelectedSkill(skill);
    const el = document.getElementById('skills');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <JourneySection onSelectSkill={handleJumpToSkill} />
        <ProjectsSection />
        <SkillsSection selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
        <PhotoGallery />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
