import CategoryCard from "@/components/ui/CategoryCard/CategoryCard";

const defaultCategories = [
  {
    id: 1,
    title: "عطر زنانه",
    description: "ظرافت در هر رایحه",
    image: "/images/categories/women.png",
    href: "/products?category=women",
  },
  {
    id: 2,
    title: "عطر مردانه",
    description: "قدرت، عمق، امضای شخصی",
    image: "/images/categories/men.png",
    href: "/products?category=men",
  },
  {
    id: 3,
    title: "رایحه‌های یونیسکس",
    description: "فراتر از مرزها",
    image: "/images/categories/unisex04.png",
    href: "/products?category=unisex",
  },
  {
    id: 4,
    title: "ست‌های هدیه",
    description: "هدیه‌ای از جنس خاطره",
    image: "/images/categories/gift04.png",
    href: "/products?category=gift-sets",
  },
];

export default function CategoriesSection({
  categories = defaultCategories,
}) {
  return (
  <section
  aria-labelledby="categories-title"
  className="mx-auto w-full max-w-7xl px-4 py-16 sm:py-20 lg:px-6"
>
  {/* Section Header */}
  <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center lg:mb-14">


  
    {/* Section Title */}
    <div className="flex items-center justify-center gap-3">
     <span
      aria-hidden="true"
      className="
      h-[1.60px] w-14 xl:w-20 2xl:w-32
        bg-linear-to-l
        from-transparent
        to-text-primary
      "
    />
      <h2
        id="categories-title"
        className="text-2xl font-semibold text-text-primary sm:text-3xl lg:text-2xl"
      >
        دسته‌بندی محصولات
      </h2>

     <span
      aria-hidden="true"
      className="
        h-[1.60px] w-14 xl:w-20 2xl:w-32
        bg-linear-to-r
        from-transparent
        to-text-primary/80
      "
    />
    </div>

    {/* Section Subtitle */}
    <p className="mt-4 text-sm leading-relaxed text-brand-primary sm:text-base lg:text-lg">
      دنیای ممورا را کشف کنید
    </p>


  </div>

  {/* Category Cards */}
  <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
    {categories.map((category) => (
      <CategoryCard
        key={category.id}
        {...category}
      />
    ))}
  </div>
</section>
  );
}