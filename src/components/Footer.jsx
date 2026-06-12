"use client";

import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    icon: "/assets/facebook.svg",
    alt: "Facebook",
    href: "#",
  },
  {
    icon: "/assets/twitter.svg",
    alt: "Twitter",
    href: "#",
  },
  {
    icon: "/assets/youtube.svg",
    alt: "YouTube",
    href: "#",
  },
  {
    icon: "/assets/instagram.png",
    alt: "Instagram",
    href: "#",
  },
  {
    icon: "/assets/whatsappImg.svg",
    alt: "WhatsApp",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer
      className="pt-16 text-white"
      style={{ backgroundColor: "rgb(0,0,26)" }}
    >
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        
        {/* Logo Section */}
        <div className="text-center lg:text-left space-y-4">
          <Link
            href="/"
            className="flex justify-center lg:justify-start items-center gap-3"
          >
            <Image
              src="/assets/logo.png"
              alt="HOGO AUTOFILMS"
              width={70}
              height={70}
              className="h-[60px] sm:h-[70px] w-auto object-contain"
            />

            <span className="font-semibold text-lg">
              HOGO AUTOFILMS
            </span>
          </Link>

          <p className="text-sm text-white/80 leading-7 max-w-md mx-auto lg:mx-0">
            HOGO AUTOFILMS India Pvt. Ltd. is built on a strong
            legacy of over 46 years in the automotive industry.
          </p>
        </div>

        <div className="text-center lg:text-left">
          <h3 className="mb-5 text-lg font-semibold">
            Our Products
          </h3>

          <ul className="space-y-3">
            {[
              "Yuva - Gloss 6 Years",
              "Vayu - Gloss 8 Years",
              "Vajra - Gloss 10 Years",
              "Vayu - Matte 8 Years",
              "Vayu - Black Gloss 8 Years",
            ].map((item, index) => (
              <li
                key={index}
                className="cursor-pointer text-white/80 hover:text-red-500 transition duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center lg:text-left">
          <h3 className="mb-5 text-lg font-semibold">
            More Products
          </h3>

          <ul className="space-y-3">
            {[
              "Vayu - Black Matte 8 Years",
              "YUKI Safety Glaze 50% - 10 Years",
              "YUKI Safety Glaze 70% Black - 10 Years",
              "YUKI Safety Glaze 70% Blue - 10 Years",
              "Sunroof Protection 3 Years",
            ].map((item, index) => (
              <li
                key={index}
                className="cursor-pointer text-white/80 hover:text-red-500 transition duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-center items-center gap-4 sm:gap-5 mt-12 px-4 flex-wrap">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gray-800 hover:scale-110 transition duration-300"
          >
            <Image
              src={social.icon}
              alt={social.alt}
              width={24}
              height={24}
              className="object-contain"
            />
          </a>
        ))}
      </div>

      <div className="w-full mt-10 border-t border-gray-700 py-5 text-center text-sm text-white/70 bg-gray-900">
        © 2026 - HOGO AUTOFILMS. All Rights Reserved.
      </div>
    </footer>
  );
}