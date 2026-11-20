import HeaderHeroSection from "@/components/site/home/HeroSection/HeaderHeroSection";
import StoreAccessSection from "@/components/site/home/storeAccessSection/StoreAccessSection";

export const metadata = {
  title: "خرید عطر و ادکلن ممورا",
  description: "فروشگاه اینترنتی عطر و ادکلن ممورا",
};

export default function Home() {
  return (
    <><HeaderHeroSection /><StoreAccessSection /></>
  );

}
