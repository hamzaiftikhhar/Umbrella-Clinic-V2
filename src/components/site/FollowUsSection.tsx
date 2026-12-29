import type { SVGProps } from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { CLINIC_SOCIAL_LINKS } from "@/lib/site";
import { Container } from "./primitives/Container";

const FOLLOW_LINKS = [
  {
    href: CLINIC_SOCIAL_LINKS.instagram,
    label: "Follow us on Instagram",
    handle: "@umbrellahealth.nyc",
    Icon: Instagram,
  },
  {
    href: CLINIC_SOCIAL_LINKS.facebook,
    label: "Follow us on Facebook",
    handle: "Umbrella Health",
    Icon: Facebook,
  },
  {
    href: CLINIC_SOCIAL_LINKS.linkedin,
    label: "Follow us on LinkedIn",
    handle: "Umbrella Health",
    Icon: Linkedin,
  },
  {
    href: CLINIC_SOCIAL_LINKS.tiktok,
    label: "Follow us on TikTok",
    handle: "@umbrella.health",
    Icon: TikTokIcon,
  },
] as const;

export function FollowUsSection() {
  return (
    <section
      className="border-t border-border/50 bg-[color:var(--cream)]"
      aria-labelledby="follow-us-heading"
    >
      <Container size="lg" className="py-14 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/70">
            Stay connected
          </p>
          <h2
            id="follow-us-heading"
            className="font-display mt-3 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-4xl"
          >
            Follow us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Clinic updates, patient education, and life at 32 West 14th Street.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FOLLOW_LINKS.map(({ href, label, handle, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col items-start gap-3 rounded-2xl border border-border/50 bg-background p-5 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[var(--shadow-card)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--mint)] text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{label}</span>
                <span className="text-xs text-muted-foreground">{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16 3v3.2A5 5 0 0 0 21 11v3a8 8 0 0 1-5-1.7V17a6 6 0 1 1-6-6h1v3.1a3 3 0 1 0 2 2.8V3h3Z" />
    </svg>
  );
}
