"use client";

import { ArrowRight, ArrowUpRight, Calendar, Check, MapPin, Phone } from "lucide-react";
import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import { BookButton } from "./primitives/BookButton";
import { GeoImage } from "./primitives/GeoImage";
import { CarePartnerSection } from "./CarePartnerSection";
import { IMG } from "@/data/images";
import { ROUTES } from "@/data/site-architecture";
import { SIDELINE_PHYSICAL_THERAPY } from "@/data/care-partners";
import {
  PT_CONDITIONS,
  PT_FINAL_CTA,
  PT_FAQ_HEADING,
  PT_GEO,
  PT_HERO,
  PT_HOWITWORKS,
  PT_NYC_FAQS,
  PT_NYC_SEO,
  PT_WHY,
} from "@/data/physical-therapy-nyc-content";
import { CLINIC_GOOGLE_MAPS_URL, SITE_PHONE } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PARTNER = SIDELINE_PHYSICAL_THERAPY;
const PHONE_TEL = SITE_PHONE.replace(/\D/g, "");

export function PhysicalTherapyNycPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[color:var(--cream)] pt-24 sm:pt-28">
        <Container size="lg" className="pb-14 sm:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/specialties" className="hover:underline">
                  Specialties
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <span aria-current="page">Physical Therapy NYC</span>
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Specialty · Rehabilitation
              </p>
              <h1 className="font-display mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.15rem]">
                {PT_HERO.h1}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                <span className="font-medium text-foreground">Quick answer: </span>
                {PT_HERO.quickAnswer}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                {PT_HERO.paragraph}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BookButton>{PT_HERO.bookCta}</BookButton>
                <a
                  href={PARTNER.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-6 py-3 text-sm font-medium text-foreground shadow-[var(--shadow-soft)] transition-colors hover:border-primary/25"
                >
                  {PT_HERO.partnerCta}
                  <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-border/50 shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/3] sm:aspect-[16/11]">
                  <GeoImage
                    src={IMG.physicalTherapyHero}
                    alt={PT_NYC_SEO.heroImageAlt}
                    fill
                    priority
                    unoptimized
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-py bg-background" aria-labelledby="pt-why-heading">
        <Container size="lg">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border/50 shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/5] sm:aspect-[5/6]">
                  <GeoImage
                    src={IMG.physicalTherapyNeck}
                    alt={PT_NYC_SEO.neckImageAlt}
                    fill
                    unoptimized
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 36vw"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Why it matters
              </p>
              <h2
                id="pt-why-heading"
                className="font-display mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
              >
                {PT_WHY.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{PT_WHY.intro}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PT_WHY.points.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-border/60 bg-card p-5 shadow-[var(--shadow-soft)]"
                  >
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {point.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        className="section-py border-y border-border/50 bg-[color:var(--cream)]/50"
        aria-labelledby="pt-conditions-heading"
      >
        <Container size="lg">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Who it helps
              </p>
              <h2
                id="pt-conditions-heading"
                className="font-display mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
              >
                {PT_CONDITIONS.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {PT_CONDITIONS.intro}
              </p>
              <div className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-border/50 shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[16/11]">
                  <GeoImage
                    src={IMG.physicalTherapyManual}
                    alt={PT_NYC_SEO.manualImageAlt}
                    fill
                    unoptimized
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
              <Link
                href={ROUTES.painManagement}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Explore pain management
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {PT_CONDITIONS.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-border/50 bg-background px-4 py-3.5 text-sm text-foreground shadow-[var(--shadow-soft)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section-py bg-background" aria-labelledby="pt-process-heading">
        <Container size="lg">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                Care path
              </p>
              <h2
                id="pt-process-heading"
                className="font-display mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
              >
                {PT_HOWITWORKS.heading}
              </h2>
              <ol className="mt-8 grid gap-4 sm:grid-cols-3">
                {PT_HOWITWORKS.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                      Step {index + 1}
                    </p>
                    <h3 className="font-display mt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border/50 shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/3]">
                  <GeoImage
                    src={IMG.physicalTherapyGuided}
                    alt={PT_NYC_SEO.guidedImageAlt}
                    fill
                    unoptimized
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 36vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CarePartnerSection
        eyebrow="Our physical therapy partner"
        heading="Sideline Physical Therapy"
        intro="Independent rehab care, coordinated with Umbrella Health when movement therapy belongs in your plan."
      />

      <section className="section-py border-t border-border/50 bg-[color:var(--cream)]/40">
        <Container size="lg">
          <div className="overflow-hidden rounded-[1.75rem] border border-border/50 bg-background p-8 shadow-[var(--shadow-elegant)] sm:p-10">
            <div className="flex flex-wrap items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                  {PT_GEO.heading}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
                  {PT_GEO.body}
                </p>
                <a
                  href={CLINIC_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Get directions to Umbrella Health
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-py bg-background" aria-labelledby="pt-faq-heading">
        <Container size="lg">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p>
            <h2
              id="pt-faq-heading"
              className="font-display mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
            >
              {PT_FAQ_HEADING}
            </h2>
          </div>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border/60 bg-card px-5 py-2 shadow-[var(--shadow-soft)] sm:px-6">
            <Accordion type="single" collapsible className="w-full">
              {PT_NYC_FAQS.map((faq, index) => (
                <AccordionItem key={faq.q} value={`pt-faq-${index}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Container>
      </section>

      <section className="section-py border-t border-border/50 bg-[color:var(--cream)]">
        <Container size="lg">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-gradient-to-br from-background via-[color:var(--secondary)]/40 to-[color:var(--accent)]/30 px-8 py-14 text-center shadow-[var(--shadow-elegant)] sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[color:var(--navy-700)]/12 blur-2xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[color:var(--navy-800)]/8 blur-2xl"
              aria-hidden
            />
            <Calendar className="mx-auto h-10 w-10 text-primary" aria-hidden />
            <h2 className="font-display mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold leading-[1.06] text-foreground sm:text-4xl">
              {PT_FINAL_CTA.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
              {PT_FINAL_CTA.paragraph1}
            </p>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              {PT_FINAL_CTA.paragraph2}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <BookButton>{PT_FINAL_CTA.bookCta}</BookButton>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-6 py-3 text-sm font-medium text-foreground shadow-[var(--shadow-soft)] hover:border-primary/25"
              >
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                {PT_FINAL_CTA.callCta}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
