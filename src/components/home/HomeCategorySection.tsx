"use client";

import Image from "next/image";
import { ArrowRight, Grid2X2 } from "lucide-react";
import { useState } from "react";
import type { Category } from "@/services/categoryService";
import { ProductCard } from "@/components/cards/ProductCard";
import { HomeSectionSlider } from "@/components/shared/HomeSectionSlider";
import { HomeSectionHeader } from "./HomeSectionHeader";
import type { HomeProduct } from "./homeData";

type HomeCategorySectionProps = {
  categories: Category[];
  featuredProducts: HomeProduct[];
};

export function HomeCategorySection({
  categories,
  featuredProducts,
}: HomeCategorySectionProps) {
  const items = categories.filter((category) => category.slug?.trim());
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const visibleProducts = selectedCategorySlug
    ? featuredProducts.filter(
      (product) =>
        product.categorySlug.trim().toLowerCase() === selectedCategorySlug,
    )
    : featuredProducts;

  if (items.length === 0 && featuredProducts.length === 0) return null;

  return (
    <>
      {items.length > 0 ? (
        <section className="vt-home-categories" aria-labelledby="vt-categories-title">
          <div className="container">
            <HomeSectionHeader
              id="vt-categories-title"
              eyebrow="EXPLORE OUR COLLECTION"
              title={
                <>
                  Shop Organic Groceries by <em>Category</em>
                </>
              }
              description="Explore premium groceries, pure ghee, spices, dry fruits, grains and traditional sweets."
              action={{ href: "/categories", label: "Explore All Categories" }}
            />

            <HomeSectionSlider label="Categories" className="vt-category-slider">
              {[
                <button
                  key="all"
                  type="button"
                  className={`vt-category${selectedCategorySlug === null ? " is-selected" : ""}`}
                  aria-label="Show all featured products"
                  aria-pressed={selectedCategorySlug === null}
                  onClick={() => setSelectedCategorySlug(null)}
                >
                  <span
                    className="vt-category__arch vt-category__arch--all"
                    aria-hidden="true"
                  >
                    <Grid2X2 size={26} strokeWidth={1.6} />
                  </span>
                  <span className="vt-category__footer">
                    <span className="vt-category__name">All</span>
                    <span className="vt-category__arrow">
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </span>
                </button>,
                ...items.map((category) => {
                  const slug = category.slug.trim().toLowerCase();
                  const selected = selectedCategorySlug === slug;
                  const icon = category.categoryIcon || "";
                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={`vt-category${selected ? " is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => setSelectedCategorySlug(selected ? null : slug)}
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
                    </button>
                  );
                }),
              ]}
            </HomeSectionSlider>
          </div>
        </section>
      ) : null}

      {featuredProducts.length > 0 ? (
        <section className="vt-category-products" aria-labelledby="vt-category-products-title">
          <div className="container">
            {/* <h2 className="vt-category-products__heading" id="vt-category-products-title">
              Featured products
            </h2> */}
            {visibleProducts.length > 0 ? (
              <HomeSectionSlider
                label="Featured products"
                className="vt-rail vt-category-products__slider"
              >
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </HomeSectionSlider>
            ) : (
              <p className="vt-category-products__empty" role="status">
                No featured products in this category yet.
              </p>
            )}
          </div>
        </section>
      ) : null}
    </>
  );
}
