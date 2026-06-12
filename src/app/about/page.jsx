"use client";

import HeroSection from "@/components/HeroSection";
import Aboutsection2 from "@/components/Aboutsection2";
import WayForwardSection from "@/components/WayForwardSection";

export default function About() {
  return (
    <>
      <HeroSection
        backgroundImage="/assets/aboutbg.png" 
        title="About Us"
        breadcrumbText="About Us"
      />

      <Aboutsection2 />
      
      <WayForwardSection />
    </>
  );
}