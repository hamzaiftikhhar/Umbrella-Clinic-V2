import { buildPageSeo } from "@/lib/page-head";
import { JsonLd } from "@/components/JsonLd";
import { BlogIndexPage } from "@/components/site/BlogIndexPage";

const seo = buildPageSeo({
  title: "Health Journal - Umbrella Health NYC Blog",
  description:
    "Browse physician-written guides by topic: primary care, cardiology, neurology, sleep, pain management, and more - clear answers for NYC patients.",
  path: "/blog",
  crumbs: [{ label: "Home", to: "/" }, { label: "Blog" }],
  robots: { index: true, follow: true },
});
export const metadata = seo.metadata;

export default function BlogRoute() {
  return (
    <>
      <JsonLd data={seo.jsonLd} />
      <BlogIndexPage />
    </>
  );
}
