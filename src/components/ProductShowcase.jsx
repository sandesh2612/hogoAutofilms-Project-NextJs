"use client";

import Image from "next/image";

export default function ProductShowcase({
  title,
  description,
  image,
  descriptionLabel = "Description :",
}) {
  return (
    <section className="max-w-full bg-[#00001a] mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 transition-all duration-700 ease-out">
      
      {/* Image Section - Left Side */}
      {/* FIX: Parent div ko ek forced 'min-h' di hai taaki container height maintain kare */}
      <div className="bg-[#0a0a2a] p-6 sm:p-8 rounded-xl flex items-center justify-center min-h-[400px]">
        <div className="relative w-full max-w-[420px] h-[420px] flex items-center justify-center">
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain transition-opacity duration-500"
            priority
          />
        </div>
      </div>

      {/* Content Section - Right Side */}
      <div className="flex flex-col justify-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          {title}
        </h2>

        <div className="text-sm space-y-2 text-[#d20000]">
          <p className="text-lg leading-relaxed">
            {descriptionLabel && <span className="font-semibold">{descriptionLabel}</span>}

            <span
              className="ml-2 text-lg text-[#7e7e7e]"
              style={{ fontFamily: "Oxanium, sans-serif" }}
            >
              {description}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}