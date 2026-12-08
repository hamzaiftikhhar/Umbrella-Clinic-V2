import { buildPageSeo } from "@/lib/page-head";
import { JsonLd } from "@/components/JsonLd";
import { PhysicalTherapyNycPage } from "@/components/site/PhysicalTherapyNycPage";
import { physicalTherapyNycPageSchemaGraph } from "@/lib/schema";
import { ROUTES } from "@/data/site-architecture";
import { PT_NYC_KEYWORDS, PT_NYC_SEO } from "@/data/physical-therapy-nyc-content";
import { IMG } from "@/data/images";
import { absoluteUrl } from "@/lib/site";

const heroImageUrl = absoluteUrl(IMG.physicalTherapyHero);

const seo = buildPageSeo({
  title: PT_NYC_SEO.title,
  description: PT_NYC_SEO.description,
  path: ROUTES.physicalTherapy,
  geo: true,
  keywords: [...PT_NYC_KEYWORDS],
  ogImage: IMG.physicalTherapyHero,
  crumbs: [
    { label: "Home", to: "/" },
    { label: "Specialties", to: ROUTES.specialtiesHub },
    { label: "Physical Therapy NYC" },
  ],
  extraSchema: [physicalTherapyNycPageSchemaGraph(heroImageUrl)],
});

export const metadata = seo.metadata;

export default function PhysicalTherapyNycRoute() {
  return (
    <>
      <JsonLd data={seo.jsonLd} />
      <PhysicalTherapyNycPage />
    </>
  );
}
