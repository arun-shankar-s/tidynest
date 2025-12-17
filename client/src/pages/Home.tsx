import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingConsultTab from '@/components/FloatingConsultTab';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { toast } = useToast();

  const scrollToSection = (section: string) => {
    const element = document.querySelector(`#${section}`);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookService = (serviceId: string) => {
    toast({
      title: "Service Selected",
      description: `You've selected our ${serviceId} service. Please fill out the contact form below.`,
    });
    scrollToSection('contact');
  };

  const handleViewProject = (projectId: string) => {
    toast({
      title: "Project Details",
      description: `Viewing project #${projectId}. Full project pages coming soon!`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={scrollToSection} />
      <HeroSection 
        onGetStarted={() => scrollToSection('contact')}
        onViewPortfolio={() => scrollToSection('portfolio')}
      />
      <AboutSection />
      <ServicesSection onBookService={handleBookService} />
      <PortfolioSection 
        onViewProject={handleViewProject}
        onViewAll={() => toast({ title: "Portfolio", description: "Full portfolio page coming soon!" })}
      />
      <ContactSection />
      <Footer />
      <FloatingConsultTab onClick={() => scrollToSection('contact')} />
    </div>
  );
}
