// Story: WS-01 | Owner: Nazish | Home page assembling Hero and all sections
import Hero from "@/components/home/Hero";
import FeaturedPlaces from "@/components/home/FeaturedPlaces";
import RoadStatusSection from "@/components/home/RoadStatusSection";
import WeatherHubSection from "@/components/home/WeatherHubSection";
import HotelsTeaser from "@/components/home/HotelsTeaser";
import WhyNorth from "@/components/home/WhyNorth";
import GalleryStoriesSection from "@/components/home/GalleryStoriesSection";
import VolunteerCta from "@/components/home/VolunteerCta";
import FloatingWidgets from "@/components/home/FloatingWidgets";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <FeaturedPlaces />
        <RoadStatusSection />
        <WeatherHubSection />
        <HotelsTeaser />
        <WhyNorth />
        <GalleryStoriesSection />
        <VolunteerCta />
      </main>
      <FloatingWidgets />
    </>
  );
}
