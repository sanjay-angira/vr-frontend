import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailContent } from "@/components/blog/BlogDetailContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchBlogBySlug } from "@/services/blogService";
import {
  getBlogPostingSchema,
  getBreadcrumbSchema,
  getFaqPageSchema,
} from "@/lib/schema";
import {
  buildPageMetadata,
  NOINDEX_ROBOTS,
  SITE_NAME,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);
  if (!blog) {
    return buildPageMetadata({
      title: `Blog not found | ${SITE_NAME}`,
      description: "The article you are looking for is unavailable.",
      path: `/blog/${encodeURIComponent(slug)}`,
      robots: NOINDEX_ROBOTS,
    });
  }

  const title = blog.seo?.metaTitle || `${blog.title} | ${SITE_NAME}`;
  const description =
    blog.seo?.metaDescription ||
    blog.excerpt ||
    `Read this article on ${SITE_NAME}.`;

  return buildPageMetadata({
    title,
    description,
    path: `/blog/${blog.slug || slug}`,
    canonicalUrl: blog.seo?.canonicalUrl,
    image: blog.seo?.ogImage || blog.image,
    openGraphTitle: blog.seo?.ogTitle || undefined,
    openGraphDescription: blog.seo?.ogDescription || undefined,
    type: "article",
  });
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const path = `/blog/${blog.slug || slug}`;
  const publishedAt = blog.date ? new Date(blog.date) : null;
  const schemas: Array<Record<string, unknown>> = [
    getBlogPostingSchema({
      title: blog.title,
      description: blog.seo?.metaDescription || blog.excerpt || undefined,
      image: blog.seo?.ogImage || blog.image,
      path,
      canonicalUrl: blog.seo?.canonicalUrl,
      datePublished:
        publishedAt && !Number.isNaN(publishedAt.getTime())
          ? publishedAt.toISOString()
          : undefined,
    }),
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
      { name: blog.title, path },
    ]),
  ];

  const faqSchema = getFaqPageSchema(blog.faqs || []);
  if (faqSchema) schemas.push(faqSchema);

  return (
    <>
      <JsonLd data={schemas} />
      <BlogDetailContent blog={blog} />
    </>
  );
}
