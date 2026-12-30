import React from "react";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import TeamSpotlightSection from "@/components/TeamSpotlightSection";
import StatsSection from "@/components/StatsSection";
import NewsSection from "@/components/NewsSection";
import BusinessesSection from "@/components/BusinessesSection";
import Showcase3DSection from "@/components/Showcase3DSection";
import CollabsSection from "@/components/CollabsSection";
import PartnersSection from "@/components/PartnersSection";
import CollaborateSection from "@/components/CollaborateSection";
import VirtualCoffeeSection from "@/components/VirtualCoffeeSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <TeamSpotlightSection />
      <StatsSection />
      <NewsSection />
      <BusinessesSection />
      <Showcase3DSection />
      <CollabsSection />
      <PartnersSection />
      <CollaborateSection />
      <VirtualCoffeeSection />
    </main>
  );
}
