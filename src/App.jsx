import { useState, useEffect } from 'react';
import data from './profileData.json';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import AccomplishmentsSection from './components/AccomplishmentsSection';
import CertificationsSection from './components/CertificationsSection';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsVisible(true);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Destructure data from JSON
  const { skills, experience, accomplishments, contact, resumeUrl, images, summary, certifications, education } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <HeroSection
        scrollY={scrollY}
        isVisible={isVisible}
        contact={contact}
        resumeUrl={resumeUrl}
        images={images}
        summary={summary}
      />
      <div className="max-w-7xl mx-auto px-6 space-y-20 py-20">
        <SkillsSection skills={skills} />
        <ExperienceSection experience={experience} />
        <AccomplishmentsSection accomplishments={accomplishments} />
        <CertificationsSection certifications={certifications} education={education} />
      </div>
    </div>
  );
}

export default App;
