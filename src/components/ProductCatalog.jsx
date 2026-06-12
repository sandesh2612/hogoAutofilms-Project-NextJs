// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";

// export default function ProductCatalog() {
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   const categories = [
//     { id: "all", label: "All" },
//     { id: "paint", label: "Paint Protection Films" },
//     { id: "sunroof", label: "Sunroof Protection Film" },
//     { id: "windshield", label: "Windshield Protection Film" },
//     { id: "safety", label: "Safety Glaze" },
//   ];


//   const products = [
//     {
//       id: 21,
//       name: "Yuva - Gloss 6 Years",
//       category: "paint",
//       image: "/assets/productimg1.jpg",
//       url: "/products/21", 
//     },
//     {
//       id: 22,
//       name: "Vayu - Gloss 8 Years",
//       category: "paint",
//       image: "/assets/productimg2.jpg",
//       url: "/products/22",
//     },
//     {
//       id: 24,
//       name: "Vajra - Gloss 10 Years",
//       category: "paint",
//       image: "/assets/productimg3.jpg",
//       url: "/products/24",
//     },
//     {
//       id: 23,
//       name: "Vayu - Matte 8 Years",
//       category: "paint",
//       image: "/assets/productimg4.jpg",
//       url: "/products/23",
//     },
//     {
//       id: 26,
//       name: "Vayu - Black Gloss 8 Years",
//       category: "paint",
//       image: "/assets/productimg5.jpg",
//       url: "/products/26",
//     },
//     {
//       id: 25,
//       name: "Vayu - Black Matte 8 Years",
//       category: "paint",
//       image: "/assets/productimg6.jpg",
//       url: "/products/25",
//     },
//     {
//       id: 18,
//       name: "YUKI Safety Glaze 50% - 10 Years",
//       category: "safety",
//       image: "/assets/productimg7.png",
//       url: "/products/18",
//     },
//     {
//       id: 7,
//       name: "YUKI Safety Glaze - 70% Black 10 Years",
//       category: "safety",
//       image: "/assets/productimg8.png",
//       url: "/products/7",
//     },
//     {
//       id: 20,
//       name: "YUKI Safety Glaze - 70% Blue 10 Years",
//       category: "safety",
//       image: "/assets/productimg9.png",
//       url: "/products/20",
//     },
//     {
//       id: 5,
//       name: "Sunroof Protection 3 Years",
//       category: "sunroof",
//       image: "/assets/productimg10.png",
//       url: "/products/5",
//     },
//     {
//       id: 6,
//       name: "Windshield Protection 2 Years",
//       category: "windshield",
//       image: "/assets/productimg11.png",
//       url: "/products/6",
//     },
//   ];

//   const filteredProducts =
//     selectedCategory === "all"
//       ? products
//       : products.filter(
//           (product) => product.category === selectedCategory
//         );

//   return (
//     <>
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 transition-all duration-700 ease-out">

//         {/* Sidebar */}
//         <div className="lg:col-span-1">
//           <div className="w-full lg:sticky lg:top-28">
//             <div
//               className="p-5 sm:p-6 rounded-xl border border-white/10 transition duration-300 hover:border-white/30"
//               style={{ background: "rgb(0,0,26)" }}
//             >
//               <h3 className="mb-5 text-lg sm:text-xl font-bold text-white">
//                 Categories
//               </h3>

//               <div className="space-y-3 text-sm sm:text-base text-gray-300">
//                 {categories.map((category) => (
//                   <label
//                     key={category.id}
//                     className="flex items-center gap-3 cursor-pointer group"
//                   >
//                     <input
//                       type="radio"
//                       name="category"
//                       className="accent-red-500"
//                       checked={selectedCategory === category.id}
//                       onChange={() =>
//                         setSelectedCategory(category.id)
//                       }
//                     />

//                     <span
//                       className={`transition-all duration-300 group-hover:text-white ${
//                         selectedCategory === category.id
//                           ? "text-white font-semibold scale-105"
//                           : ""
//                       }`}
//                     >
//                       {category.label}
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Products Grid */}
//         <div className="lg:col-span-3">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//             {filteredProducts.map((product) => (
//               <Link
//                 key={product.id}
//                 href={product.url}
//                 className="block h-full w-full"
//               >
//                 <div
//                   className="group rounded-xl overflow-hidden shadow-lg border border-white/20 transition-all duration-500 flex flex-col h-[380px] w-full hover:-translate-y-2 hover:shadow-2xl"
//                   style={{ background: "#ffffff" }}
//                 >
//                   {/* Product Image */}
//                   <div className="h-[220px] md:h-[300px] overflow-hidden flex items-center justify-center bg-[#f7f7f7] flex-shrink-0">
//                     <Image
//                       src={product.image}
//                       alt={product.name}
//                       width={500}
//                       height={500}
//                       className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-110"
//                     />
//                   </div>

//                   {/* Product Title */}
//                   <div
//                     className="p-4 text-center flex-1 flex items-center justify-center"
//                     style={{ background: "rgb(0,0,26)" }}
//                   >
//                     <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white leading-snug px-4">
//                       {product.name}
//                     </h3>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(2.5rem);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </>
//   );
// }