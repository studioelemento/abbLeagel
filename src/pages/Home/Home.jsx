import Hero from './components/Hero';
import AboutthePractice from './components/AboutthePractice';
import PracticeArea from './components/PracticeArea';
import OurApproach from './components/OurApproach';
import GetinTouch from './components/GetinTouch';

const Home = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#F7F3EB] text-[#14243A] pt-[80px]" id="home">
      {/* Hero Section */}
      <Hero onNavigate={onNavigate} />

      {/* About the Practice Section */}
      <AboutthePractice onNavigate={onNavigate} />

      {/* Practice Areas Section */}
      <PracticeArea onNavigate={onNavigate} />

      {/* Our Approach Section */}
      <OurApproach onNavigate={onNavigate} />

      {/* Get in Touch Section */}
      <GetinTouch onNavigate={onNavigate} />
    </div>
  );
};

export default Home;
