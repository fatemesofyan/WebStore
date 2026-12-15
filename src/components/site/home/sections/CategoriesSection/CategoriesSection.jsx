import CategoryCard from "./CategoryCard";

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
  className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-12 lg:px-8"
>
  {/* Section Header */}
  <div className="mx-auto mb-4 sm:mb-7 flex max-w-2xl flex-col items-center text-center lg:mb-9">



    {/* Section Title */}
    <div className="flex w-full items-center justify-center gap-2 sm:gap-3">
     <span
      aria-hidden="true"
      className="
      h-px w-6 shrink-0 sm:w-14 xl:w-20
        bg-linear-to-l
        from-transparent
        to-brand-primary
      "
    />
      <h2
        id="categories-title"
        className="text-xl font-bold leading-tight text-text-primary sm:text-3xl"
      >
        دسته‌بندی محصولات
      </h2>

     <span
      aria-hidden="true"
      className="
        h-px w-6 shrink-0 sm:w-14 xl:w-20
        bg-linear-to-r
        from-transparent
        to-brand-primary/80
      "
    />
    </div>

    {/* Section Subtitle */}
    <p className="mt-1 sm:mt-2 text-sm leading-7 text-text-secondary sm:text-base">
      دنیای ممورا را کشف کنید
    </p>


  </div>

  {/* Category Cards */}
  <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4 lg:gap-5">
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
