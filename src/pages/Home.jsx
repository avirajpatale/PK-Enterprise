import Hero from '../components/Hero.jsx';
import AboutSection from '../components/AboutSection.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import ProjectsSection from '../components/ProjectsSection.jsx';
import ProcessSection from '../components/ProcessSection.jsx';
import Testimonials from '../components/Testimonials.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsSection />
      <ProcessSection />
      <Testimonials />
      <ContactSection />
    </>
  );
}
