"use client";
import React from "react";
import HeroSection from "@/components/main/HeroSection";
import StatisticsSection from "@/components/main/StatisticsSection";
import HistorySection from "@/components/main/HistorySection";
import VisionMissionSection from "@/components/main/VisionMissionSection";
import PartnerSection from "@/components/main/PartnerSection";
import ResearchSection from "@/components/main/ResearchSection";
import NewsSection from "@/components/main/NewsSection";
import PublicationSection from "@/components/main/PublicationSection";
import EventSection from "@/components/main/EventSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      {/* Hero */}
      <HeroSection />

      {/* Lab Impact Statistics */}
      <StatisticsSection />

      {/* Research Projects */}
      <ResearchSection />

      {/* Vision & Missions */}
      <VisionMissionSection />

      {/* Strategic Partners */}
      <PartnerSection />

      {/* Research Journey & History */}
      <HistorySection />

      {/* Publications */}
      <PublicationSection />

      {/* Latest News */}
      <NewsSection />

      {/* Programs / Inisiatif Riset */}
      <EventSection />
    </div>
  );
}
