// Components ko hamesha aise 'import' kiya jata hai
import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";

export default function Gallery() {
  return (
    <>
      <HeroSection
        backgroundImage="/assets/gallerybg.jpg" 
        title="Gallery"
        breadcrumbText="Gallery"
      />

      <GallerySection />
    </>
  );
}