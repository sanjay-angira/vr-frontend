import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryShopDescription } from "@/components/shop/CategoryShopDescription";
import { AllProducts } from "@/components/shop/AllProducts";
import { StoreCatalogSkeleton } from "@/components/shop/StoreCatalogSkeleton";
import { HeroBannerSection } from "@/components/sections/HeroBannerSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getBreadcrumbSchema,
  getCollectionPageSchema,
} from "@/lib/schema";
import {
  buildPageMetadata,
  getCategoryPageMetadata,
  NOINDEX_ROBOTS,
  SITE_NAME,
} from "@/lib/seo";
import API_ENDPOINTS from "@/services/api/API_ENDPOINT";
import { getData } from "@/services/api/apiService";

type CategoryRecord = {
  id: number;
  name?: string | null;
  categoryName?: string | null;
  slug?: string | null;
  categorySlug?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  image?: string | null;
  desktopImage?: string | null;
  tabletImage?: string | null;
  mobileImage?: string | null;
  link?: string | null;
  bannerImage?: string | null;
};

type CategoryResponse = {
  success?: boolean;
  data?: CategoryRecord | null;
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

const fetchCategoryResponse = cache(
  async (slug: string): Promise<CategoryResponse> =>
    (await getData(
      API_ENDPOINTS.CUSTOMER.CATEGORY_BY_SLUG(slug),
      undefined,
      { auth: false },
    )) as CategoryResponse,
);

function getCategoryName(category: CategoryRecord): string {
  return category.name || category.categoryName || "";
}

function getCategorySlug(category: CategoryRecord, fallback: string): string {
  return category.slug || category.categorySlug || fallback;
}

function getCategoryDescription(category: CategoryRecord): string {
  return category.description || category.shortDescription || "";
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const categoryResponse = await fetchCategoryResponse(slug);
  const category = categoryResponse?.success ? categoryResponse.data : null;

  if (!category) {
    return buildPageMetadata({
      title: `Category not found | ${SITE_NAME}`,
      description: "The category you are looking for is unavailable.",
      path: `/category/${encodeURIComponent(slug)}`,
      robots: NOINDEX_ROBOTS,
    });
  }

  const description = getCategoryDescription(category)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return getCategoryPageMetadata(getCategoryName(category), {
    slug: getCategorySlug(category, slug),
    description: description || undefined,
    image: category.image || category.desktopImage || category.bannerImage,
  });
}

export default async function CategoryShopPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const categoryRes = await fetchCategoryResponse(slug);
  if (!categoryRes?.success || !categoryRes.data) {
    notFound();
  }
  const categoryName = getCategoryName(categoryRes.data);
  const categorySlug = getCategorySlug(categoryRes.data, slug);
  const category = {
    id: categoryRes.data.id,
    name: categoryName,
    slug: categorySlug,
    description: getCategoryDescription(categoryRes.data),
    image: categoryRes.data.image || categoryRes.data.desktopImage || null,
    bannerImage: categoryRes.data.bannerImage || null,
  };
  const heroBanner = {
    id: categoryRes.data.id,
    desktopImage:
      categoryRes.data.desktopImage || categoryRes.data.bannerImage || "",
    tabletImage:
      categoryRes.data.tabletImage ||
      categoryRes.data.desktopImage ||
      categoryRes.data.bannerImage ||
      "",
    mobileImage:
      categoryRes.data.mobileImage ||
      categoryRes.data.desktopImage ||
      categoryRes.data.bannerImage ||
      "",
    link: categoryRes.data.link || "",
  };
  const plainDescription = category.description
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const categoryPath = `/category/${category.slug}`;

  return (
    <>
      <HeroBannerSection banners={[heroBanner]} />
      <JsonLd data={[
        getCollectionPageSchema({
          name: category.name,
          path: categoryPath,
          description: plainDescription || undefined,
        }),
        getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/products" },
          { name: category.name, path: categoryPath },
        ]),
      ]} />
      <Suspense
        fallback={<StoreCatalogSkeleton title={categoryName || "Products"} />}
      >
        <AllProducts
          key={category.slug}
          slug={slug}
          initialCategory={category}
        />
      </Suspense>
      <Suspense>
        <CategoryShopDescription
          name={categoryName}
          description={category.description}
        />
      </Suspense>
    </>
  );
}
