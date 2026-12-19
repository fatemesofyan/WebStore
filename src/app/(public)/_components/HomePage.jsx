import CategoriesSection from "@/components/site/home/sections/CategoriesSection/CategoriesSection";
import GiftSection from "@/components/site/home/sections/GiftSection/GiftSection";
import HeroSection from "@/components/site/home/sections/HeroSection/HeroSection";
import PurchaseBenefits from "@/components/site/home/sections/PurchaseBenefits/PurchaseBenefits";
import PerfumeFinderBanner from "@/components/site/home/sections/PerfumeFinderBanner/PerfumeFinderBanner";
import { ProductSection } from "@/features/products";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <ProductSection layout="carousel" headingAs="h1" showCatalogLink limit={16} />
      <PerfumeFinderBanner />
      <PurchaseBenefits />
      <GiftSection />
    </>
  );
}
