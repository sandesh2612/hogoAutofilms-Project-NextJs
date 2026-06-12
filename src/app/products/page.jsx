"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const gallerybg = "/assets/gallerybg.jpg";

// Product Images
const productimg1 = "/assets/productimg1.jpg";
const productimg2 = "/assets/productimg2.jpg";
const productimg3 = "/assets/productimg3.jpg"; 
const productimg4 = "/assets/productimg4.jpg";
const productimg5 = "/assets/productimg5.jpg";
const productimg6 = "/assets/productimg6.jpg";
const productimg7 = "/assets/productimg7.png";
const productimg8 = "/assets/productimg8.png";
const productimg9 = "/assets/productimg9.png";
const productimg10 = "/assets/productimg10.png";
const productimg11 = "/assets/productimg11.png";

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "paint", label: "Paint Protection Films" },
    { id: "sunroof", label: "Sunroof Protection Film" },
    { id: "windshield", label: "Windshield Protection Film" },
    { id: "safety", label: "Safety Glaze" },
  ];

  const products = [
    {
      id: 21,
      slug: "21",
      name: "Yuva - Gloss 6 Years",
      category: "paint",
      image: productimg1,
    },
    {
      id: 22,
      slug: "22",
      name: "Vayu - Gloss 8 Years",
      category: "paint",
      image: productimg2,
    },
    {
      id: 24,
      slug: "24",
      name: "Vajra - Gloss 10 Years",
      category: "paint",
      image: productimg3,
    },
    {
      id: 23,
      slug: "23",
      name: "Vayu - Matte 8 Years",
      category: "paint",
      image: productimg4,
    },
    {
      id: 26,
      slug: "26",
      name: "Vayu - Black Gloss 8 Years",
      category: "paint",
      image: productimg5,
    },
    {
      id: 25,
      slug: "25",
      name: "Vayu - Black - Matte 8 Years",
      category: "paint",
      image: productimg6,
    },
    {
      id: 18,
      slug: "18",
      name: "YUKI Safety Glaze 50% - 10 Years",
      category: "safety",
      image: productimg7,
    },
    {
      id: 7,
      slug: "7",
      name: "YUKI Safety Glaze - 70% Black 10 Years",
      category: "safety",
      image: productimg8,
    },
    {
      id: 20,
      slug: "20",
      name: "YUKI Safety Glaze - 70% Blue 10 Years",
      category: "safety",
      image: productimg9,
    },
    {
      id: 5,
      slug: "5",
      name: "Sunroof Protection 3 Years",
      category: "sunroof",
      image: productimg10,
    },
    {
      id: 6,
      slug: "6",
      name: "Windshield Protection 2 Years",
      category: "windshield",
      image: productimg11,
    },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <>
      {/* Banner Section */}
      <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px] overflow-hidden">
        <Image
          src={gallerybg}
          alt="Product Banner"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1
            className="text-2xl sm:text-3xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "Oxanium, sans-serif" }}
          >
            Product
          </h1>

          <div className="w-full max-w-4xl border-t border-white/20 my-6" />

          <div className="flex items-center gap-2 text-white text-sm sm:text-base">
            <Link
              href="/"
              className="hover:text-red-500 transition duration-300"
            >
              Home
            </Link>

            <span className="text-gray-300">›</span>

            <span className="font-semibold">Shop</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="bg-[#00001a] px-4 sm:px-6 py-10 sm:py-14 md:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10">
          
          {/* Categories */}
          <div className="lg:col-span-1">
            <div
              className="p-5 sm:p-6 rounded-xl border border-white/10 hover:border-white/30 transition"
              style={{ background: "rgb(0,0,26)" }}
            >
              <h3 className="mb-5 text-lg sm:text-xl font-bold text-white">
                Categories
              </h3>

              <div className="space-y-3 text-sm sm:text-base text-gray-300">
                {categories.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="category"
                      className="accent-red-500"
                      checked={selectedCategory === category.id}
                      onChange={() =>
                        setSelectedCategory(category.id)
                      }
                    />

                    <span
                      className={`transition-all duration-300 group-hover:text-white ${
                        selectedCategory === category.id
                          ? "text-white font-semibold scale-105"
                          : ""
                      }`}
                    >
                      {category.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="block h-full"
                >
                  <div
                    className={`group rounded-xl overflow-hidden shadow-lg border border-white/20 flex flex-col h-[380px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-700 ${
                      index < 3
                        ? "opacity-100 translate-y-0"
                        : "animate-fadeInUp"
                    }`}
                  >
                    {/* Image */}
                    <div className="h-[200px] md:h-[300px] bg-[#f7f7f7] flex items-center justify-center overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={350}
                        height={300}
                        className="max-h-full object-contain transition duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Title */}
                    <div
                      className="flex-1 flex items-center justify-center p-4 text-center"
                      style={{ background: "rgb(0,0,26)" }}
                    >
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug line-clamp-2 px-4">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .animate-fadeInUp {
            animation: fadeInUp 0.7s ease-out forwards;
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(2.5rem);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>
    </>
  );
}