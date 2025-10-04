import GuideHeader from "@/components/GuideHeader";
import HeroSection from "@/components/HeroSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import InteractiveMap from "@/components/InteractiveMap";
import TopRecommendations from "@/components/TopRecommendations";
import ItinerarySection from "@/components/ItinerarySection";
import AuthorProfile from "@/components/AuthorProfile";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <GuideHeader />
      <HeroSection />
      <InteractiveMap />
      <ActivitiesSection />
      <TopRecommendations />
      <ItinerarySection />
      <AuthorProfile />
      <Footer />
    </div>
  );
};

export default Index;
