import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import {
  CLINIC_GOOGLE_MAPS_URL,
  CLINIC_MAP_EMBED_URL,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_PHONE,
} from "@/lib/site";

export function ClinicMap() {
  return (
    <section aria-labelledby="map-heading" className="section-py bg-secondary/30">
      <Container size="lg">
        <div className="mb-8 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-primary/70">
            Find us
          </p>
          <h2
            id="map-heading"
            className="font-display text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl"
          >
            Primary Care Clinic NYC near <span className="text-primary">Union Square</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Umbrella Health is a primary care clinic NYC patients can reach easily, at 32 West 14th
            Street, New York, NY 10011, steps from Union Square. We welcome patients from Union
            Square, Greenwich Village, the Flatiron District, Chelsea, the West Village, and across
            Manhattan.
          </p>
          <dl className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <div>
              <dt className="inline font-medium text-foreground">Address: </dt>
              <dd className="inline">{SITE_ADDRESS}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-foreground">Phone: </dt>
              <dd className="inline">{SITE_PHONE}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-foreground">Email: </dt>
              <dd className="inline">{SITE_EMAIL}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-foreground">Hours: </dt>
              <dd className="inline">
                Monday, Tuesday, and Friday 9am to 7pm. Wednesday and Thursday 9am to 5pm. Saturday
                and Sunday 10am to 4pm.
              </dd>
            </div>
            <div>
              <dt className="inline font-medium text-foreground">Subway: </dt>
              <dd className="inline">Union Square station, L, N, Q, R, W, 4, 5, and 6 trains.</dd>
            </div>
            <div>
              <dt className="inline font-medium text-foreground">Access: </dt>
              <dd className="inline">
                step-free entrance, ADA-compliant exam rooms, and accessible restrooms.
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            <a
              href={CLINIC_GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              Get directions
            </a>
            {" · "}
            <Link
              href="/contact-us"
              className="font-medium text-primary underline underline-offset-4"
            >
              Contact us
            </Link>
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-[1.75rem] border border-border/60 shadow-[var(--shadow-card)]">
          <iframe
            title="Map of Umbrella Health, primary care clinic NYC near Union Square"
            src={CLINIC_MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[420px] w-full border-0 transition-[filter] duration-500 ease-[var(--ease-premium)] [filter:grayscale(0.4)_contrast(1.02)] group-hover:[filter:grayscale(0)] sm:h-[500px]"
          />
        </div>
      </Container>
    </section>
  );
}
