/**
 * Trusted care partners Umbrella Health works with for coordinated patient care.
 * Keep claims conservative — partners are independent practices unless stated otherwise.
 */

export interface CarePartner {
  id: string;
  name: string;
  tagline: string;
  role: string;
  summary: string;
  phone: string;
  email: string;
  website: string;
  websiteLabel: string;
  instagram: string;
  instagramUrl: string;
  logo: string;
  logoAlt: string;
}

export const SIDELINE_PHYSICAL_THERAPY: CarePartner = {
  id: "sideline-physical-therapy",
  name: "Sideline Physical Therapy",
  tagline: "Move better. Live higher.",
  role: "Physical therapy partner",
  summary:
    "When rehabilitation and movement care are part of your plan, Umbrella Health coordinates with Sideline Physical Therapy — an independent PT practice focused on helping patients move with less pain and more confidence.",
  phone: "(718) 773-4190",
  email: "info@sidelinept.com",
  website: "https://www.sidelinept.com",
  websiteLabel: "sidelinept.com",
  instagram: "@Sidelineptny",
  instagramUrl: "https://www.instagram.com/sidelineptny/",
  logo: "/images/partners/sideline-physical-therapy-alt.webp",
  logoAlt: "Sideline Physical Therapy — Move better. Live higher.",
};

/** Ordered list for partner sections / future partners. */
export const CARE_PARTNERS: CarePartner[] = [SIDELINE_PHYSICAL_THERAPY];
