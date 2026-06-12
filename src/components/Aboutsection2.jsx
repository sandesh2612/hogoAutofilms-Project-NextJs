"use client";

import Image from "next/image";
import Link from "next/link";

const aboutImage1 = "/assets/aboutpage1.jpeg";
const aboutImage4 = "/assets/aboutpage4.jpeg";

export default function Aboutsection2() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#7e7e7e]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* LEFT: OVERLAPPING IMAGES (Exactly like your photo) */}
        <div className="relative w-full max-w-[450px] mx-auto lg:mx-0 h-[380px] sm:h-[480px]">
          
          
          <div className="absolute top-0 left-0 w-[65%] h-[72%] z-20 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#7e7e7e]">
            <Image
              src={aboutImage1}
              alt="Expert applying film"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="absolute bottom-0 right-0 w-[65%] h-[72%] z-10 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={aboutImage4}
              alt="Car detailing"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>

        <div className="text-center lg:text-left">

          <div className="flex justify-center lg:justify-start mb-10">
            <div className="inline-block">
              <div className="relative inline-block">
                <span className="absolute -top-3 left-20 w-[40%] h-[2px] bg-[#d20000]" />

                <h2 className="font-bold tracking-[0.2em] sm:tracking-[0.3em] text-[#00001a] text-lg sm:text-xl uppercase">
                  ABOUT US
                </h2>

                <span className="absolute -bottom-3 left-0 w-[40%] h-[2px] bg-[#d20000]" />
              </div>
            </div>
          </div>

          <p className="leading-relaxed mb-6 text-sm sm:text-base text-[#00001a] text-justify sm:text-left font-medium">

            
            HOGO AUTOFILMS India Pvt. Ltd. is built on a strong legacy of over
            46 years in the automotive industry. Since its inception in 1979,
            the group has been driven by a clear vision to deliver
            uncompromised quality and lasting value to customers.
          </p>

          <p className="leading-relaxed mb-6 text-sm sm:text-base text-[#00001a] text-justify sm:text-left font-medium">
            With an unwavering focus on quality and consistency, the
            organization established a strong presence across automotive
            accessories and auto components. Over the years, it expanded its
            portfolio to include premium seat covers, body covers, floor mats,
            steering covers, and a wide range of auto components, serving both
            the aftermarket and leading automobile manufacturers.
          </p>

          <p className="leading-relaxed mb-10 text-sm sm:text-base text-[#00001a] text-justify sm:text-left font-medium">
            This commitment to excellence has earned approvals from major OEMs
            such as Maruti Suzuki, Hyundai Motor India, Mahindra &amp;
            Mahindra, and MG Motor, reinforcing its reputation as a trusted
            partner for high-quality automotive solutions.
          </p>

          {/* Button */}
          {/* <Link href="/about"> tag add kiya hai future use ke liye */}
          {/* <Link href="/about">
            <button className="group relative overflow-hidden rounded-sm bg-[#d20000] px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-700 shadow-lg">
              <span className="relative z-10">Read More</span>
            </button>
          </Link> */}

        </div>
      </div>
    </section>
  );
}