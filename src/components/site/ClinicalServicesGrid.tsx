import { Container } from "./primitives/Container";
import { ClinicalServiceRows } from "./primitives/ClinicalServiceCard";
import { CLINICAL_SERVICES } from "@/data/clinical-services";

const HOME_SERVICE_COPY: Record<
  string,
  { title?: string; description?: string; imageAlt?: string }
> = {
  "/primary-care-doctor-nyc": {
    title: "Primary Care in NYC",
    description:
      "Start with primary care in NYC that covers preventive care, annual physicals, chronic disease management, and personalized treatment for every stage of life.",
    imageAlt: "Primary care in NYC consultation at Umbrella Health",
  },
  "/specialties/medical-weight-loss-clinic-nyc": {
    description:
      "Reach sustainable weight loss with physician-supervised programs, personalized nutrition guidance, and evidence-based medical treatments.",
  },
  "/specialties/neurologist-nyc": {
    description:
      "Get expert diagnosis and treatment for neurological conditions, with personalized care for brain, spine, and nervous system health.",
  },
};

const clinicalServices = CLINICAL_SERVICES.map((service) => {
  const homeCopy = HOME_SERVICE_COPY[service.href];
  const title = homeCopy?.title ?? service.label;
  return {
    title,
    href: service.href,
    description: homeCopy?.description ?? service.description,
    imageUrl: service.imageUrl,
    imageAlt: homeCopy?.imageAlt ?? `${title} Umbrella Health NYC`,
  };
});

export function ClinicalServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-py bg-background">
      <Container size="lg">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-primary/70">
            Everything Under One Roof, One Umbrella
          </p>
          <h2
            id="services-heading"
            className="font-display text-balance text-3xl font-medium leading-[1.04] tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl"
          >
            NYC Primary Care <span className="text-primary">and Board-Certified Specialists</span>
          </h2>
          <p className="mt-5 text-base font-normal leading-relaxed text-muted-foreground sm:text-lg">
            Umbrella Health brings together primary care, internal medicine, and board-certified
            specialists to deliver coordinated, patient-centered healthcare under one roof in
            Manhattan.
          </p>
        </div>

        <div className="mt-12 overflow-visible sm:mt-14">
          <ClinicalServiceRows services={clinicalServices} />
        </div>
      </Container>
    </section>
  );
}
