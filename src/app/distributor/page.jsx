"use client";

import { MapPin } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import Link from "next/link"; // FIX 1: Link import kiya redirection ke liye

export default function DistributorLocations() {
  const regions = [
    { state: "Gujarat", citiesCount: 1 },
    { state: "Maharashtra", citiesCount: 1 },
    { state: "Other", citiesCount: 0 },
  ];

  return (
    <>
      <HeroSection
        backgroundImage="/assets/Distributer-Bg.png"
        title="Our Distributor"
        breadcrumbText="Distributor"
      />

      {/* Main Container - Dark Background */}
      <div className="w-full bg-[#000015] px-4 sm:px-8 md:px-12 py-16 sm:py-24 min-h-[60vh] flex items-center justify-center">
        
        {/* Grid for Cards */}
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          
          {regions.map((region, index) => (
            <div
              key={index}
              
              className="group bg-[#0a0a1f] border border-white/5 rounded-[20px] p-6 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(210,0,0,0.15)] hover:border-[#d20000]"
            >
              {/* Top Section */}
              <div className="flex-grow">
                {/* Icon Box */}
                <div className="w-14 h-14 rounded-[14px] bg-white/5 flex items-center justify-center mb-6 border border-white/5">
                  <MapPin size={26} className="text-[#d20000]" strokeWidth={2.5} />
                </div>

                {/* State Name */}
                <h2
                  // FIX 4: Hover karne par text white se red ho jayega
                  className="text-[26px] sm:text-3xl font-bold text-white mb-8 tracking-wide transition-colors duration-300 group-hover:text-[#d20000]"
                  style={{ fontFamily: "Oxanium, sans-serif" }}
                >
                  {region.state}
                </h2>
              </div>

              {/* Bottom Section (Divider + Footer) */}
              <div className="mt-auto">
                {/* Subtle Divider */}
                <div className="w-full h-px bg-white/10 mb-5 group-hover:bg-[#d20000]/30 transition-colors duration-300" />

                {/* Footer Content */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm font-medium">
                    Active Cities
                  </span>
                  
                 
                  <Link href="/contact">
                    <span
                      
                      className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider cursor-pointer transition-all duration-300 bg-[#d20000]/10 text-[#d20000] border border-[#d20000]/20 group-hover:bg-[#d20000] group-hover:text-white"
                    >
                      {region.citiesCount} {region.citiesCount === 1 ? "City" : "Cities"}
                    </span>
                  </Link>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </>
  );
}