

import Hero from "@/components/Hero";
import AboutSection from "@/components/Aboutsection";
import Warrantysection from "@/components/Warrantysection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Whychoosesection from "@/components/Whychoosesection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ParallaxSection from "@/components/ParallaxSection";
import FAQSection from "@/components/FAQSection";
import Instagramsection from "@/components/Instagramsection";


export default function Home() {

  console.log("hii");
  

  return (
    <>
      <Hero />
      <AboutSection />
       <Warrantysection />
      <TestimonialsSection />
      <Whychoosesection />
      <BeforeAfterSection />
      <ParallaxSection />
      <FAQSection />
      <Instagramsection />
      
      </>
    
  );
}