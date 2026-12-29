import { Link } from "@/components/AppLink";
import { Container } from "./primitives/Container";
import { BookButton } from "./primitives/BookButton";
import { ROUTES } from "@/data/site-architecture";
import { SITE_PHONE } from "@/lib/site";

const LINK = "font-medium text-primary underline underline-offset-4";

const DIFFERENCE_TOPICS = [
  {
    id: "pc-im-same",
    title: "Is internal medicine the same as primary care?",
  },
  {
    id: "pc-im-pcp",
    title: "PCP vs internist: what is the difference between a PCP and an internist?",
  },
  {
    id: "pc-im-choose",
    title: "Do you need an internist or a primary care doctor?",
  },
] as const;

const LAB_TOPICS = [
  { id: "pc-labs-request", title: "What blood work to request from your PCP" },
  { id: "pc-labs-cbc", title: "What labs are included in a CBC and CMP" },
  { id: "pc-labs-a1c", title: "Hemoglobin A1c and lipid panel" },
  { id: "pc-labs-visit", title: "Blood tests at your primary care visit and annual checkup" },
] as const;

const VISIT_TOPICS = [
  {
    id: "pc-visit-same",
    title: "Is an annual physical visit and annual wellness exam the same?",
  },
  { id: "pc-visit-preventive", title: "Preventive visit vs annual wellness visit" },
  {
    id: "pc-visit-combined",
    title: "Can an annual wellness visit be combined with a regular office visit?",
  },
] as const;

function TopicNav({
  items,
  label,
}: {
  items: readonly { id: string; title: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label} className="flex flex-col gap-2">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="rounded-xl border border-border/50 bg-background px-4 py-3 text-sm font-medium leading-snug text-foreground transition-colors hover:border-primary/30 hover:bg-[color:var(--mint)]/30"
        >
          {item.title}
        </a>
      ))}
    </nav>
  );
}

export function HomePrimaryCareGuides() {
  return (
    <>
      <section className="section-py bg-background" aria-labelledby="pc-im-heading">
        <Container size="lg">
          <h2
            id="pc-im-heading"
            className="font-display max-w-4xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-4xl"
          >
            Primary Care and Internal Medicine in NYC: What&apos;s the Difference?
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Primary care is the ongoing, first-contact care you get for prevention, checkups, and
            common illnesses. Internal medicine is a medical specialty focused on adult health, and
            many internists serve as primary care physicians. At Umbrella Health, our primary care
            team includes internal medicine, so adults in NYC can get both kinds of care in one
            place. Learn more about our{" "}
            <Link href={ROUTES.primaryCare} className={LINK}>
              primary care services in NYC
            </Link>
            .
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(16rem,0.38fr)_minmax(0,1fr)] lg:gap-10">
            <div className="lg:sticky lg:top-28">
              <TopicNav
                items={DIFFERENCE_TOPICS}
                label="Primary care and internal medicine questions"
              />
            </div>

            <div className="space-y-4">
              <article
                id="pc-im-same"
                className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-[color:var(--cream)]/45 p-6 sm:p-7"
              >
                <h3 className="text-xl font-semibold text-foreground">
                  Is internal medicine the same as primary care?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Not exactly, but they overlap. Primary care describes the role of your main
                  doctor, who handles prevention, routine visits, and everyday health problems.
                  Internal medicine is a specialty, and internists complete residency training in
                  adult medicine. Many internists work as primary care physicians, so your primary
                  care doctor may be an internist.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Family medicine physicians also provide primary care, and they train to care for
                  patients of all ages. The main difference is training focus, not the day-to-day
                  care most adults receive.
                </p>
              </article>

              <article
                id="pc-im-pcp"
                className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-background p-6 sm:p-7"
              >
                <h3 className="text-xl font-semibold text-foreground">
                  PCP vs internist: what is the difference between a PCP and an internist?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  A PCP, or primary care provider, is the clinician you see first for checkups,
                  preventive care, and new health concerns, and who coordinates your care. An
                  internist is a physician trained in internal medicine who diagnoses and treats
                  illness in adults. An internist can be your PCP, and so can a family medicine
                  physician.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  People often search for &quot;internal medicine vs primary care&quot; or
                  &quot;internist vs primary care doctor&quot; when choosing a doctor. If you are an
                  adult who wants one doctor for prevention, ongoing care, and referrals, either an
                  internist or a family medicine physician can fill that role.
                </p>
              </article>

              <article
                id="pc-im-choose"
                className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-[color:var(--cream)]/45 p-6 sm:p-7"
              >
                <h3 className="text-xl font-semibold text-foreground">
                  Do you need an internist or a primary care doctor?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Most adults do well with either an internist or a family medicine physician as
                  their primary care doctor. Choose an internist if you want a physician focused on
                  adult medicine, especially if you manage ongoing conditions. Choose a family
                  medicine physician if you prefer a doctor trained to care for patients across
                  ages.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  What matters most is a doctor who knows your history, sees you for prevention, and
                  coordinates specialists when you need them. Our physicians include Dr. Cale Li,
                  Internal Medicine, and family medicine physicians. See the full team on{" "}
                  <Link href={ROUTES.ourTeam} className={LINK}>
                    our team
                  </Link>
                  .
                </p>
              </article>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-py bg-[color:var(--cream)]/40" aria-labelledby="pc-labs-heading">
        <Container size="lg">
          <h2
            id="pc-labs-heading"
            className="font-display max-w-4xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-4xl"
          >
            Primary Care Bloodwork and Labs in NYC
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Primary care doctors order bloodwork to check your overall health, screen for conditions
            such as diabetes and high cholesterol, look into symptoms, and monitor ongoing
            conditions or medications. Common panels include the complete blood count (CBC),
            comprehensive metabolic panel (CMP), hemoglobin A1c, and lipid panel. At Umbrella
            Health, our physicians order lab work based on your age, history, symptoms, and risk
            factors, and we offer blood work and laboratory testing through our{" "}
            <Link href={ROUTES.diagnostics} className={LINK}>
              diagnostic testing in NYC
            </Link>{" "}
            services.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {LAB_TOPICS.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="rounded-full border border-border/60 bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/30"
              >
                {topic.title}
              </a>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article
              id="pc-labs-request"
              className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-background p-6 shadow-[var(--shadow-soft)] sm:p-7"
            >
              <h3 className="text-xl font-semibold text-foreground">
                What blood work to request from your PCP
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Ask your primary care doctor which tests fit your age, family history, symptoms, and
                conditions. Common choices include a CBC, a CMP, a lipid panel, blood glucose or
                hemoglobin A1c, and thyroid tests. There is no single complete panel for everyone,
                so your doctor chooses tests that can change your care.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Before your visit, list your medications and any symptoms, and ask whether you need
                to fast before your blood draw.
              </p>
            </article>

            <article
              id="pc-labs-cbc"
              className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-background p-6 shadow-[var(--shadow-soft)] sm:p-7"
            >
              <h3 className="text-xl font-semibold text-foreground">
                What labs are included in a CBC and CMP
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                A CBC, or complete blood count, measures red blood cells, hemoglobin, hematocrit,
                white blood cells, and platelets. It helps detect anemia, infection, and some blood
                disorders. A CMP, or comprehensive metabolic panel, checks glucose, kidney function,
                liver enzymes and proteins, and electrolytes such as sodium and potassium.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Doctors often order both together because they give a broad picture of your health
                from one blood draw.
              </p>
            </article>

            <article
              id="pc-labs-a1c"
              className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-background p-6 shadow-[var(--shadow-soft)] sm:p-7"
            >
              <h3 className="text-xl font-semibold text-foreground">
                Hemoglobin A1c and lipid panel
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                A hemoglobin A1c test shows your average blood sugar over about the past 2 to 3
                months. Doctors use it to screen for prediabetes and diabetes and to monitor
                diabetes treatment. A lipid panel measures total cholesterol, LDL cholesterol, HDL
                cholesterol, and triglycerides, which help estimate your risk of heart disease.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Your doctor may also order these tests when checking heart health or looking into
                symptoms such as chest pain, alongside other tests.
              </p>
            </article>

            <article
              id="pc-labs-visit"
              className="scroll-mt-28 rounded-[1.5rem] border border-border/50 bg-background p-6 shadow-[var(--shadow-soft)] sm:p-7"
            >
              <h3 className="text-xl font-semibold text-foreground">
                Blood tests at your primary care visit and annual checkup
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Many routine blood tests can be done as part of a primary care visit or annual
                checkup, or scheduled soon after. Your doctor reviews your results with you and
                explains what they mean for your health. Which tests you need depends on your age,
                risk factors, and any conditions you manage.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Bloodwork is a routine part of primary care, and results help guide prevention and
                treatment decisions.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-py bg-background" aria-labelledby="pc-annual-heading">
        <Container size="lg">
          <h2
            id="pc-annual-heading"
            className="font-display max-w-4xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-4xl"
          >
            Primary Care in NYC: Annual Physical vs Annual Wellness Visit vs Preventive Visit
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            An annual physical is a head-to-toe checkup with a physical exam. A Medicare Annual
            Wellness Visit is a preventive benefit focused on a personalized prevention plan, health
            risk assessment, and screenings schedule, not a hands-on physical exam. A preventive
            visit is any visit focused on preventing illness, such as screenings, vaccines, and
            counseling. Umbrella Health offers annual physical exams, annual wellness exams, and
            preventive health screenings.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {VISIT_TOPICS.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="rounded-full border border-border/60 bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/30"
              >
                {topic.title}
              </a>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            <article
              id="pc-visit-same"
              className="scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-border/50"
            >
              <div className="border-b border-border/50 bg-[color:var(--mint)]/40 px-6 py-4 sm:px-7">
                <h3 className="text-xl font-semibold text-foreground">
                  Is an annual physical visit and annual wellness exam the same?
                </h3>
              </div>
              <div className="px-6 py-6 sm:px-7">
                <p className="text-base leading-relaxed text-muted-foreground">
                  No. An annual physical usually includes a physical exam, vital signs, a review of
                  your history and medications, and lab tests when needed. A Medicare Annual
                  Wellness Visit reviews your health history, medications, and risk factors, checks
                  your thinking and mood, and creates or updates a personalized prevention plan with
                  a schedule of screenings.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Medicare covers an Annual Wellness Visit once every 12 months after you have had
                  Medicare Part B for more than 12 months. The first year of Part B includes a
                  one-time &quot;Welcome to Medicare&quot; preventive visit instead.
                </p>
              </div>
            </article>

            <article
              id="pc-visit-preventive"
              className="scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-border/50"
            >
              <div className="border-b border-border/50 bg-[color:var(--mint)]/40 px-6 py-4 sm:px-7">
                <h3 className="text-xl font-semibold text-foreground">
                  Preventive visit vs annual wellness visit
                </h3>
              </div>
              <div className="px-6 py-6 sm:px-7">
                <p className="text-base leading-relaxed text-muted-foreground">
                  A preventive visit is a broad term for care that helps prevent illness, such as
                  screenings, immunizations, and counseling. The Annual Wellness Visit is a specific
                  Medicare benefit within preventive care. Outside Medicare, many insurance plans
                  cover an annual preventive visit, sometimes called a wellness exam or preventive
                  checkup.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Coverage rules differ by plan, so check your insurance or see our{" "}
                  <Link href={ROUTES.insurance} className={LINK}>
                    insurance page
                  </Link>
                  .
                </p>
              </div>
            </article>

            <article
              id="pc-visit-combined"
              className="scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-border/50"
            >
              <div className="border-b border-border/50 bg-[color:var(--mint)]/40 px-6 py-4 sm:px-7">
                <h3 className="text-xl font-semibold text-foreground">
                  Can an annual wellness visit be combined with a regular office visit?
                </h3>
              </div>
              <div className="px-6 py-6 sm:px-7">
                <p className="text-base leading-relaxed text-muted-foreground">
                  Often, yes. If you raise a new or ongoing problem during a preventive or wellness
                  visit, your doctor can address it at the same appointment. Your plan may treat the
                  problem-focused part as a separate service, which can affect your cost sharing.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Tell our team when you book if you want to discuss a health concern during your
                  annual visit, and ask your plan how it covers combined visits.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-border/50 bg-[color:var(--cream)]/50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              Book your annual physical or wellness visit at Umbrella Health. Book online or call{" "}
              {SITE_PHONE}.
            </p>
            <BookButton>Book appointment</BookButton>
          </div>
        </Container>
      </section>
    </>
  );
}
