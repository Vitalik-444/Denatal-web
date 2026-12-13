import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import TrustSection from './components/sections/TrustSection'
import AboutSection from './components/sections/AboutSection'
import ServicesSection from './components/sections/ServicesSection'
import WhySection from './components/sections/WhySection'
import TeamSection from './components/sections/TeamSection'
import GallerySection from './components/sections/GallerySection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import AppointmentSection from './components/sections/AppointmentSection'
import ContactSection from './components/sections/ContactSection'
import FaqSection from './components/sections/FaqSection'
import { useTheme } from './hooks/useTheme'
import { useScrollEffects } from './hooks/useScrollEffects'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const scrolled = useScrollEffects()
  const bookAppointment = () => {
    document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <Header scrolled={scrolled} theme={theme} onToggleTheme={toggleTheme} onBook={bookAppointment} />
      <main>
        <HeroSection onBook={bookAppointment} />
        <TrustSection />
        <AboutSection />
        <ServicesSection onBook={bookAppointment} />
        <WhySection onBook={bookAppointment} />
        <TeamSection />
        <GallerySection />
        <TestimonialsSection />
        <AppointmentSection />
        <ContactSection />
        <FaqSection />
      </main>
      <Footer onBook={bookAppointment} />
    </div>
  )
}
