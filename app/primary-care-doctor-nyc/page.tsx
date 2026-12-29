import { buildPageSeo } from "@/lib/page-head";
import { JsonLd } from "@/components/JsonLd";
import { PrimaryCareNycPage } from "@/components/site/PrimaryCareNycPage";
import { primaryCareNycPageSchemaGraph } from "@/lib/schema";
import { ROUTES } from "@/data/site-architecture";
import { PRIMARY_CARE_SEO } from "@/data/primary-care-nyc-content";

const seo = buildPageSeo({
  title: PRIMARY_CARE_SEO.title,
  description: PRIMARY_CARE_SEO.description,
  path: ROUTES.primaryCare,
  geo: true,
  keywords: [
    "primary care doctor NYC",
    "primary care physician NYC",
    "primary care doctor Manhattan",
    "PCP NYC",
    "same-day primary care",
  ],
  ogImage: "/images/primary-care-nyc.webp",
  extraSchema: [primaryCareNycPageSchemaGraph()],
});
export const metadata = seo.metadata;

export default function PrimaryCareDoctorNycRoute() {
  return (
    <>
      <JsonLd data={seo.jsonLd} />
      <PrimaryCareNycPage />
    </>
  );
}
