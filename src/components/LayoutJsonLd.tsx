"use client";

import { usePathname } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, webSiteSchema } from "@/lib/schema";

/** Homepage uses a single @graph; other routes keep the global Organization and WebSite blocks. */
export function LayoutJsonLd() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/primary-care-doctor-nyc") return null;
  return <JsonLd data={[organizationSchema(), webSiteSchema()]} />;
}
