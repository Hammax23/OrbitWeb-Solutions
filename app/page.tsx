import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturedSolutions from '@/components/FeaturedSolutions';
import EngagingAudience from '@/components/EngagingAudience';
import OurServices from '@/components/OurServices';
import StatsSection from '@/components/StatsSection';
import ProudProjects from '@/components/ProudProjects';
import FeaturedInsights from '@/components/FeaturedInsights';
import Cform from '@/components/Cform';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedSolutions />
      <EngagingAudience />
      <OurServices/>
      <StatsSection />
      <ProudProjects />
      <FeaturedInsights />
      <Cform/>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
