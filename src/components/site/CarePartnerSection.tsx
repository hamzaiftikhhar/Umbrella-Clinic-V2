import { ArrowRight, ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import { GeoImage } from "./primitives/GeoImage";
import { CARE_PARTNERS, type CarePartner } from "@/data/care-partners";

function PartnerCard({ partner }: { partner: CarePartner }) {
  const phoneTel = partner.phone.replace(/\D/g, "");

  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-border/50 bg-background shadow-[var(--shadow-elegant)]">
      <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="relative flex min-h-[14rem] items-center justify-center bg-[#0a0a0a] px-8 py-12 sm:min-h-[18rem] sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(76, 175, 80, 0.18), transparent 65%)",
            }}
            aria-hidden
          />
          <div className="relative w-full max-w-[22rem]">
            <GeoImage
              src={partner.logo}
              alt={partner.logoAlt}
              width={1024}
              height={292}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            {partner.role}
          </p>
          <h2 className="font-display mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            {partner.name}
          </h2>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-[#4CAF50]">
            {partner.tagline}
          </p>
          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted-foreground">
            {partner.summary}
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Phone
              </dt>
              <dd className="mt-1.5">
                <a
                  href={`tel:${phoneTel}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden />
                  {partner.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Email
              </dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${partner.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden />
                  {partner.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Website
              </dt>
              <dd className="mt-1.5">
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  {partner.websiteLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Instagram
              </dt>
              <dd className="mt-1.5">
                <a
                  href={partner.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Instagram className="h-4 w-4 text-primary" aria-hidden />
                  {partner.instagram}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Visit Sideline Physical Therapy
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CarePartnerSection({
  partners = CARE_PARTNERS,
  eyebrow = "Care network",
  heading = "Physical therapy, coordinated with your care",
  intro = "Pain and recovery often need more than one discipline. We partner with trusted specialists so your plan can include skilled rehabilitation when it’s the right next step.",
  specialtyHref,
  specialtyLabel = "View Physical Therapy NYC",
}: {
  partners?: CarePartner[];
  eyebrow?: string;
  heading?: string;
  intro?: string;
  specialtyHref?: string;
  specialtyLabel?: string;
}) {
  if (!partners.length) return null;

  return (
    <section
      id="care-partners"
      className="section-py border-t border-border/50 bg-background"
      aria-labelledby="care-partners-heading"
    >
      <Container size="lg">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            {eyebrow}
          </p>
          <h2
            id="care-partners-heading"
            className="font-display mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>
          {specialtyHref ? (
            <Link
              href={specialtyHref}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              {specialtyLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : null}
        </div>

        <div className="mt-10 space-y-8 sm:mt-12">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </Container>
    </section>
  );
}
