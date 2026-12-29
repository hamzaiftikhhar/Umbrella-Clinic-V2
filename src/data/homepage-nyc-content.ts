/** Homepage SEO copy for Primary Care NYC. Visible FAQ answers must match homepage schema. */

export const HOME_SEO = {
  title: "Primary Care NYC & Specialists | Umbrella Health Manhattan",
  description:
    "Primary care NYC and specialists under one roof at Umbrella Health, 32 West 14th Street near Union Square. Book a same-day visit today.",
  h1: "Primary Care NYC and Specialists near Union Square",
} as const;

export const HOME_FAQ_INTRO =
  "Insurance, services, referrals, and how to book primary care in NYC: the essentials before your first visit.";

export const HOME_FAQ_GROUPS = [
  { id: "visits", label: "Visits" },
  { id: "insurance", label: "Insurance" },
  { id: "care", label: "Care" },
] as const;

export type HomeFaqGroup = (typeof HOME_FAQ_GROUPS)[number]["id"];

export const HOME_FAQS = [
  {
    q: "Do you accept insurance?",
    a: "Yes. Umbrella Health accepts Medicare plans and many major insurance plans for primary care NYC and specialty visits, and offers self-pay options for preventive and specialized programs. See our insurance page for details, or call (347) 667-8272 and our team will check your coverage.",
    group: "insurance",
  },
  {
    q: "What services do you provide?",
    a: "Our medical clinic in NYC offers primary care, cardiology and vascular medicine, neurology, sleep medicine, interventional pain management, physical therapy, medical weight loss, diagnostic testing, and preventive health services.",
    group: "care",
  },
  {
    q: "Do I need referrals for specialists?",
    a: "No. You do not need a referral to see our doctors. Your primary care team can refer you to our cardiology, neurology, sleep medicine, and pain management specialists in the same building, which saves you outside referrals and extra appointments.",
    group: "insurance",
  },
  {
    q: "What makes Umbrella Health different?",
    a: "Umbrella Health brings primary care and specialists in NYC together under one roof at 32 West 14th Street, with in-house diagnostics and one shared record, so your doctors work from the same information.",
    group: "care",
  },
  {
    q: "Where can I find primary care in NYC near Union Square?",
    a: "Umbrella Health provides primary care near Union Square at 32 West 14th Street, New York, NY 10011, close to Greenwich Village, the Flatiron District, Chelsea, and the West Village. We offer preventive care, annual physicals, and access to specialists in the same building, with same-day appointments available whenever possible.",
    group: "visits",
  },
  {
    q: "Is Umbrella Health accepting new patients for primary care in NYC?",
    a: "Yes. We welcome new adult patients for preventive care, annual physical exams, chronic disease management, and ongoing primary care in NYC. Book online or call (347) 667-8272 to schedule your first visit.",
    group: "visits",
  },
  {
    q: "Do you accept Medicaid for adult primary care?",
    a: "Umbrella Health works with a variety of insurance plans, including certain Medicaid plans. Coverage depends on your specific plan, so call (347) 667-8272 before your visit and our staff will check your insurance and explain your options.",
    group: "insurance",
  },
  {
    q: "How do I book an appointment?",
    a: "Book online through our appointment button, or call (347) 667-8272. You can also send a message through our contact page.",
    group: "visits",
  },
  {
    q: "What are your hours?",
    a: "We are open Monday, Tuesday, and Friday from 9am to 7pm, Wednesday and Thursday from 9am to 5pm, and Saturday and Sunday from 10am to 4pm.",
    group: "visits",
  },
  {
    q: "Do I need a referral with a PPO or HMO in NYC?",
    a: "It depends on your plan. PPO plans usually let you see in-network specialists without a referral, while HMO plans usually require a referral from your primary care doctor. Check your plan details or call us at (347) 667-8272, and our team will help you check your coverage.",
    group: "insurance",
  },
  {
    q: "Can my primary care doctor refer me to a specialist?",
    a: "Yes. Your primary care doctor can refer you to a specialist when you need one. At Umbrella Health, our primary care team works alongside cardiology, neurology, sleep medicine, and pain management specialists in the same building, which makes coordinated referrals easier.",
    group: "care",
  },
  {
    q: "When should I see a doctor for a headache?",
    a: "See a doctor if your headaches are new, keep coming back, get worse, or do not improve with rest and over-the-counter medicine. Get emergency care right away for a sudden, severe headache, or a headache with weakness, confusion, trouble speaking, vision changes, fever, or a stiff neck. Our neurology team evaluates headaches and migraines. Learn more about our neurology services.",
    group: "care",
  },
  {
    q: "How do I sign in to the Umbrella Health patient portal?",
    a: "Go to the Umbrella Health patient portal and sign in with your email and password. You can view results, send messages to your care team, and manage scheduling. If you need an account, create one at your first visit.",
    group: "care",
  },
  {
    q: "How can I get my medical records?",
    a: "You can view your results in the Umbrella Health patient portal. For help with your medical records, call us at (347) 667-8272 or email info@myumbrellahealth.com.",
    group: "care",
  },
  {
    q: "Where is Umbrella Health located?",
    a: "Umbrella Health is at 32 West 14th Street, New York, NY 10011, steps from Union Square. The Union Square station serves the L, N, Q, R, W, 4, 5, and 6 trains.",
    group: "visits",
  },
] as const;
