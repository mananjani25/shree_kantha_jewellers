import PromotionalBanner from '@/components/PromotionalBanner';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeatureSection from '@/components/FeatureSection';
import BestSellerSection from '@/components/BestSellerSection';
import SpotlightSection from '@/components/SpotlightSection';
import NewCollectionSection from '@/components/NewCollectionSection';
import InfiniteCarouselSection from '@/components/InfiniteCarouselSection';
import ContactFormSection from '@/components/ContactFormSection';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* <PromotionalBanner /> */}
      <Header />
      <HeroSection />
      <FeatureSection />
      <BestSellerSection />
      <SpotlightSection />
      <NewCollectionSection />
      <InfiniteCarouselSection />
      <ContactFormSection />
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}

