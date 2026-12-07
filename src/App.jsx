import AmbientPetals from './components/AmbientPetals';
import BackToTop from './components/BackToTop';
import FinalSurpriseSection from './components/FinalSurpriseSection';
import HeroSection from './components/HeroSection';
import JourneyTimeline from './components/JourneyTimeline';
import MusicPlayer from './components/MusicPlayer';
import Navbar from './components/Navbar';
import PhotoGallery from './components/PhotoGallery';
import SilverJubileeSection from './components/SilverJubileeSection';
import SpecialLetter from './components/SpecialLetter';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#14263D] text-[#F8F3E9]">
      {/* Continuous fixed background animation layer behind all sections */}
      <AmbientPetals />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <JourneyTimeline />
        <PhotoGallery />
        <SpecialLetter />
        <SilverJubileeSection />
        <FinalSurpriseSection />
      </main>

      <BackToTop />
      <MusicPlayer />
    </div>
  );
}
