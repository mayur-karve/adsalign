
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import OnboardingSection from '@/components/OnboardingSection';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import OurClientsSection from '@/components/OurClientsSection';
import ClientLogosSection from '@/components/ClientLogosSection';
import ComparisonSection from '@/components/ComparisonSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <OnboardingSection />
      <CaseStudiesSection />
      <OurClientsSection />
      <ClientLogosSection />
      <ComparisonSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
