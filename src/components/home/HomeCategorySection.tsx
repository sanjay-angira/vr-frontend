import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/services/categoryService";
import { buildShopHref } from "@/utils/shopFilterUrl";
import { HomeSectionHeader } from "./HomeSectionHeader";

export function HomeCategorySection({ categories }: { categories: Category[] }) {
  const items = categories.filter((category) => category.slug?.trim());
  if (items.length === 0) return null;

  return (
    <section className="vt-home-categories" aria-labelledby="vt-categories-title">
      <div className="container">
        <HomeSectionHeader
          id="vt-categories-title"
          // eyebrow="Shop by category"
          title={
            <>
              Shop by <em>Category</em>
            </>
          }
          // description="Explore authentic Indian spices, sweets, dry fruits, snacks and everyday essentials."
          action={{ href: "/categories", label: "All categories" }}
        />

        <ul className="vt-categories__grid">
          {items.map((category) => {
            const slug = category.slug.trim();
            const icon = category.categoryIcon || "";
            return (
              <li key={category.id}>
                <Link
                  href={buildShopHref({ categorySlugs: [slug] })}
                  className="vt-category"
                >
                  <span className="vt-category__arch" aria-hidden="true">
                    {icon ? (
                      <Image
                        src={icon}
                        alt=""
                        width={160}
                        height={160}
                        sizes="96px"
                        className="vt-category__icon"
                      />
                    ) : (
                      <span className="vt-category__initial">
                        {category.name.charAt(0)}
                      </span>
                    )}
                  </span>
                  <span className="vt-category__footer">
                    <span className="vt-category__name">{category.name}</span>
                    <span className="vt-category__arrow">
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
