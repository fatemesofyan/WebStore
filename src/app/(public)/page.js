import HeaderHeroSection from "@/components/site/home/HeroSection/HeaderHeroSection";
import PurchaseBenefits from "@/components/site/home/PurchaseBenefits/PurchaseBenefits";
import GiftSection from "@/components/site/home/giftSection/GiftSection";
import StoreAccessSection from "@/components/site/home/giftSection/GiftSection";
import CategoriesSection from "@/components/site/home/sections/CategoriesSection/CategoriesSection";
import PerfumeFinderBanner from "@/features/site/perfume-finder/components/PerfumeFinderBanner/PerfumeFinderBanner";

export const metadata = {
  title: "خرید عطر و ادکلن ممورا",
  description: "فروشگاه اینترنتی عطر و ادکلن ممورا",
};

export default function Home() {
  return (
    <>
    <HeaderHeroSection />
    <CategoriesSection/>
  <PerfumeFinderBanner/>
    <PurchaseBenefits />
    <GiftSection/>
    </>
  );

}
