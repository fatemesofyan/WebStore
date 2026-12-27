import CategoriesSection from "@/components/site/home/sections/CategoriesSection/CategoriesSection";
import GiftSection from "@/components/site/home/sections/GiftSection/GiftSection";
import HeroSection from "@/components/site/home/sections/HeroSection/HeroSection";
import PurchaseBenefits from "@/components/site/home/sections/PurchaseBenefits/PurchaseBenefits";
import PerfumeFinderBanner from "@/components/site/home/sections/PerfumeFinderBanner/PerfumeFinderBanner";
import { ProductSection } from "@/features/products";
import { getProductCollection } from "@/features/products/services/productCollectionService";
import AboutPreview from "@/features/about/components/AboutPreview";
import ArticleSection from "@/features/articles/components/ArticleSection";
import { getArticles } from "@/features/articles/services/articleService";
import { ROUTES } from "@/config/routes";

function CollectionSection({ collectionKey }) {
  const collection = getProductCollection(collectionKey);
  if (!collection?.products.length) return null;
  return (
    <ProductSection
      collectionKey={collectionKey}
      title={collection.title}
      description={collection.description}
      products={collection.products}
      layout="carousel"
      showCatalogLink
      catalogHref={ROUTES.PRODUCT_COLLECTION(collectionKey)}
      limit={16}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <ProductSection collectionKey="memora" layout="carousel" headingAs="h1" showCatalogLink limit={16} />
      <CollectionSection collectionKey="best-sellers" />
      <PerfumeFinderBanner />
      <CollectionSection collectionKey="recommended" />
      <GiftSection />
      <CollectionSection collectionKey="gift-sets" />
      <PurchaseBenefits />
      <ArticleSection articles={getArticles().slice(0, 6)} layout="carousel" showAllLink />
      <AboutPreview />
    </>
  );
}
