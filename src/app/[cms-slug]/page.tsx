import { normalizeSpaces } from "@/lib/richText";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FeatherEye } from "@/components/home/HomeSectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchCmsPageBySlug } from "@/services/cmsPageService";
import {
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/schema";
import {
  NOINDEX_ROBOTS,
  SEO_PAGES,
  SITE_NAME,
  getCmsPageMetadata,
  getCmsSeoKey,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ "cms-slug": string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { "cms-slug": slug } = await params;
  const mapped = getCmsPageMetadata(slug);
  if (mapped) return mapped;

  const page = await fetchCmsPageBySlug(slug);
  if (!page) {
    return {
      title: `Page not found | ${SITE_NAME}`,
      robots: NOINDEX_ROBOTS,
    };
  }

  return (
    getCmsPageMetadata(slug, page.title, page.content) || {
      title: `${page.title} | ${SITE_NAME}`,
    }
  );
}

export default async function CmsPageRoute({ params }: PageProps) {
  const { "cms-slug": slug } = await params;
  const page = await fetchCmsPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const normalizedSlug = slug.trim().toLowerCase();
  const seoKey = getCmsSeoKey(normalizedSlug);
  const seoEntry = seoKey ? SEO_PAGES[seoKey] : null;
  const path = seoEntry?.path || `/${normalizedSlug}`;
  const pageName = seoEntry?.title.split("|")[0].trim() || page.title;
  const description = seoEntry?.description;

  const schemas: Array<Record<string, unknown>> = [
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: pageName, path },
    ]),
  ];

  schemas.unshift(
    getWebPageSchema({
      name: pageName,
      path,
      description,
    })
  );

  return (
    <>
      <JsonLd data={schemas} />
      <section className="vt-cms">
        <div className="container cms-page-shell">
          <header className="cms-page-header">
            <nav className="vt-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.title}</span>
            </nav>
            <p className="vt-eyebrow">
              <FeatherEye className="vt-eyebrow__mark" />
              Vrindavan Tattva
            </p>
            <h1 className="vt-title cms-page-title">{page.title}</h1>
          </header>
          <div
            className="cms-page-content rich-html"
            dangerouslySetInnerHTML={{ __html: normalizeSpaces(page.content) }}
          />
          <aside className="vt-cms-help" aria-label="Customer support">
            <p>Still have a question?</p>
            <Link href="/contact-us" className="vt-button vt-button--forest">
              Contact us
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
