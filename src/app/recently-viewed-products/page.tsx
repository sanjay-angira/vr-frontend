import type { Metadata } from "next";
import { RecentlyViewedPageContent } from "@/components/sections/RecentlyViewedPageContent";
import { NOINDEX_ROBOTS, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Recently Viewed | Vrindavan Tattva",
  description: "Products you recently viewed on Vrindavan Tattva.",
  path: "/recently-viewed-products",
  robots: NOINDEX_ROBOTS,
});

export default function RecentlyViewedProductsPage() {
  return <RecentlyViewedPageContent />;
}
