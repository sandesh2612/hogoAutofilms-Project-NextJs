import products from "@/data/products.json";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import SpecificationSection from "@/components/SpecificationSection";

export default function ProductDetails({ params }) {
  const { slug } = params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-white">
          Product not found
        </h1>
      </div>
    );
  }

 
  const imagePath = `/assets/${product.image}`; 
  const gallerybg = "/assets/gallerybg.jpg";

  return (
    <>
      <HeroSection 
        backgroundImage={gallerybg}
        title={product.title}
        title2="Product"
        breadcrumbText={product.title}
      />

      <ProductShowcase
        title={product.title}
        description={product.description}
        image={imagePath}
        descriptionLabel=""
      />
      
      <SpecificationSection />
    </>
  );
}