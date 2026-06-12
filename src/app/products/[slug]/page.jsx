import products from "@/data/products.json";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import SpecificationSection from "@/components/SpecificationSection";


export default async function ProductDetails({ params }) {
  const { slug } = await params;

  
  const product = products.find(
    (item) => String(item.slug) === String(slug) || String(item.id) === String(slug)
  );

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center mt-32">
        <h1 className="text-3xl font-bold text-white">
          Oops! Product nahi mila. (Aapka URL Slug: {slug})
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
        descriptionLabel="Description :"
      />
      
      <SpecificationSection />
    </>
  );
}