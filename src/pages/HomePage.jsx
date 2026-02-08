import Hero from '../components/layout/Hero';
import AboutSection from '../components/home/AboutSection';
import UpcomingEvents from '../components/home/UpcomingEvents';
import CallToAction from '../components/home/CallToAction';
import ContactSection from '../components/home/ContactSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <UpcomingEvents />
      <CallToAction />
      <ContactSection />
    </>
  );
}
