import { GeoImage } from "./primitives/GeoImage";
import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import { SectionHeading } from "./primitives/SectionHeading";
import { FAQList, faqSchema, type QA } from "./primitives/FAQList";
import { PHYSICIANS } from "@/data/physicians";
import { HOME_FAQ_GROUPS, HOME_FAQ_INTRO, HOME_FAQS } from "@/data/homepage-nyc-content";
import { ROUTES } from "@/data/site-architecture";

const FAQ_LINK = "font-medium text-primary underline underline-offset-4";

export const homeFaqs: QA[] = HOME_FAQS.map(({ q, a }) => ({ q, a }));

function faqRichAnswer(question: string, answer: string) {
  if (question === "Do you accept insurance?") {
    return (
      <>
        Yes. Umbrella Health accepts Medicare plans and many major insurance plans for primary care
        NYC and specialty visits, and offers self-pay options for preventive and specialized
        programs. See our{" "}
        <Link href={ROUTES.insurance} className={FAQ_LINK}>
          insurance page
        </Link>{" "}
        for details, or call (347) 667-8272 and our team will check your coverage.
      </>
    );
  }
  if (question === "How do I book an appointment?") {
    return (
      <>
        Book online through our appointment button, or call (347) 667-8272. You can also send a
        message through our{" "}
        <Link href={ROUTES.contactUs} className={FAQ_LINK}>
          contact page
        </Link>
        .
      </>
    );
  }
  if (question === "When should I see a doctor for a headache?") {
    return (
      <>
        See a doctor if your headaches are new, keep coming back, get worse, or do not improve with
        rest and over-the-counter medicine. Get emergency care right away for a sudden, severe
        headache, or a headache with weakness, confusion, trouble speaking, vision changes, fever,
        or a stiff neck. Our neurology team evaluates headaches and migraines. Learn more about our{" "}
        <Link href={ROUTES.neurology} className={FAQ_LINK}>
          neurology services
        </Link>
        .
      </>
    );
  }
  if (question === "How do I sign in to the Umbrella Health patient portal?") {
    return (
      <>
        Go to the Umbrella Health{" "}
        <Link href="/portal" className={FAQ_LINK}>
          patient portal
        </Link>{" "}
        and sign in with your email and password. You can view results, send messages to your care
        team, and manage scheduling. If you need an account, create one at your first visit.
      </>
    );
  }
  if (question === "How can I get my medical records?") {
    return (
      <>
        You can view your results in the Umbrella Health{" "}
        <Link href="/portal" className={FAQ_LINK}>
          patient portal
        </Link>
        . For help with your medical records, call us at (347) 667-8272 or email
        info@myumbrellahealth.com.
      </>
    );
  }
  return answer;
}

const HELP_AVATARS = PHYSICIANS;

function FAQHelpContact({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-center pl-3">
        {HELP_AVATARS.map((physician, index) => (
          <div
            key={physician.id}
            className="relative -ml-3 h-11 w-11 overflow-hidden rounded-full border-2 border-background bg-muted shadow-[var(--shadow-soft)] first:ml-0 sm:h-12 sm:w-12"
            style={{ zIndex: HELP_AVATARS.length - index }}
          >
            <GeoImage
              src={physician.image}
              alt={`${physician.name} ${physician.specialty} at Umbrella Health NYC`}
              fill
              className="object-cover object-top"
              sizes="48px"
            />
          </div>
        ))}
      </div>
      <p className="mt-4 text-base text-foreground">
        Need more help?{" "}
        <Link
          href="/contact-us"
          className="font-medium text-accent-emerald underline decoration-accent-emerald/50 underline-offset-[6px] transition-colors hover:text-accent-emerald/80 hover:decoration-accent-emerald"
        >
          Contact us
        </Link>
      </p>
    </div>
  );
}

export function HomeFAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-py bg-background">
      <Container size="lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            as="h2"
            id="faq-heading"
            title="Frequently Asked Questions About Primary Care NYC"
            description={HOME_FAQ_INTRO}
          />
          <FAQHelpContact className="shrink-0" />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {HOME_FAQ_GROUPS.map((group) => {
            const items = HOME_FAQS.filter((item) => item.group === group.id).map(({ q, a }) => ({
              q,
              a,
              richAnswer: faqRichAnswer(q, a),
            }));

            return (
              <div
                key={group.id}
                className="rounded-[1.5rem] border border-border/60 bg-card px-5 py-4 shadow-[var(--shadow-card)] sm:px-6"
              >
                <p className="text-base font-semibold text-foreground">{group.label}</p>
                <div className="mt-1">
                  <FAQList items={items} />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export { faqSchema };
