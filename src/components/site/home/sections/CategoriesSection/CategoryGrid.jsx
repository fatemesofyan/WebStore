import CategoryCard from "./CategoryCard";

export default function CategoryGrid({ categories }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4 lg:gap-5">
      {categories.map((category) => (
        <CategoryCard key={category.id} {...category} />
      ))}
    </div>
  );
}
