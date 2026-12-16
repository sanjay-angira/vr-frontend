import Link from "next/link";
import { FeatherEye } from "@/components/home/HomeSectionHeader";
import { CategoryCard } from "@/components/cards/CategoryCard";
import type { Category } from "@/services/categoryService";

type CategoriesPageContentProps = {
  categories: Category[];
};

export function CategoriesPageContent({
  categories,
}: CategoriesPageContentProps) {
  return (
    <section className="categories-page vt-categories-page">
      <div className="container">
        <header className="vt-page-head">
          <h1 className="vt-title">
            All <em>categories</em>
          </h1>
        </header>

        {categories.length === 0 ? (
          <p className="categories-page__message">No categories available yet.</p>
        ) : (
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
