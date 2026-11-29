import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { env } from '../src/config/env';

const prisma = new PrismaClient();

const features = [
  {
    title: 'Natural Conversations',
    description: 'Voxa follows the thread of a conversation, not just a script. It catches the real request, asks one useful follow-up, and answers in a voice that sounds comfortable on the phone.',
    icon: 'MessageSquareText',
    order: 1,
  },
  {
    title: '24/7 Availability',
    description: 'The phone gets answered when your team is in a meeting, on the road, or asleep. Callers get a clear answer instead of voicemail, at any hour.',
    icon: 'Clock3',
    order: 2,
  },
  {
    title: 'Seamless Human Handoff',
    description: 'When a caller asks for a person or the request gets complicated, Voxa transfers the call with the transcript and a short summary. Your teammate picks up the conversation, not a fresh start.',
    icon: 'UsersRound',
    order: 3,
  },
  {
    title: 'Omnichannel Voice',
    description: 'Use the same agent on the phone, your website, and WhatsApp. The conversation history follows the caller, so they do not have to explain themselves twice.',
    icon: 'Share2',
    order: 4,
  },
  {
    title: 'Built-in Analytics',
    description: 'See what callers asked, which questions got answered, and where people handed off to your team. The dashboard is built for daily decisions, not a monthly report.',
    icon: 'BarChart3',
    order: 5,
  },
  {
    title: 'Enterprise Security',
    description: 'Recordings and transcripts are encrypted in transit and at rest, with access limited to the people you choose. Audit logs show who opened what and when.',
    icon: 'ShieldCheck',
    order: 6,
  },
];

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: 'month',
    description: 'For small teams that want every call answered without adding headcount.',
    features: [
      '200 call minutes each month',
      '1 agent with your greeting and FAQs',
      'Call history and basic reports',
      'Email support',
      'Phone and website channels',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: 99,
    period: 'month',
    description: 'For teams whose phone line has become the bottleneck.',
    features: [
      '2,000 call minutes each month',
      '5 agents for different jobs or voices',
      'Call, sentiment and conversion reports',
      'Priority support',
      'Custom voice and greeting',
      'Handoff to a person with full context',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 499,
    period: 'month',
    description: 'For high-volume teams with security and workflow requirements.',
    features: [
      'Call minutes to match your volume',
      'As many agents as your team needs',
      'Custom model tuning',
      'Named success manager',
      'SSO and audit logs',
      'Uptime SLA',
    ],
    popular: false,
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Head of CX',
    company: 'Northwind Retail',
    quote: 'Before Voxa, our team spent the first hour every morning calling customers back. Now 40% of those calls are handled on the first try, and our satisfaction scores have gone up.',
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Founder & CEO',
    company: 'Loopback Logistics',
    quote: 'We were missing about 30 calls a day. Voxa picked them up, booked the follow-ups, and sent our team only the conversations that needed a person. Setup took one afternoon.',
    rating: 5,
  },
  {
    name: 'Amara Okafor',
    role: 'Ops Director',
    company: 'BrightPath Clinics',
    quote: 'Appointment booking used to tie up two people all morning. Voxa confirms the slot, sends the reminder, and drops the details into our calendar. Our front desk finally has time to greet patients.',
    rating: 5,
  },
];

const faqs = [
  {
    question: 'How fast can I deploy my first voice agent?',
    answer: 'Most teams are live the same day. You can create an account, answer a few questions about your business, and try the agent on a demo call before you connect a real number.',
    order: 1,
  },
  {
    question: 'What does Voxa cost?',
    answer: 'Plans start at $29 a month for 200 call minutes. You can try Voxa free for 14 days without a card, then move up only when your call volume grows.',
    order: 2,
  },
  {
    question: 'Which channels does Voxa support?',
    answer: 'Phone, website chat and WhatsApp. One agent can handle all three, and your team sees the same conversation history in every channel.',
    order: 3,
  },
  {
    question: 'Can Voxa hand off to a human?',
    answer: 'Yes. If a caller asks for a person, or the agent reaches the edge of what it knows, it transfers the call with the transcript and a short summary. Your teammate does not have to ask the caller to start over.',
    order: 4,
  },
  {
    question: 'Is my customer data safe?',
    answer: 'Yes. Recordings and transcripts are encrypted in transit and at rest, and access is limited to the people you choose. We keep audit logs so you can see who opened what.',
    order: 5,
  },
  {
    question: 'Do I need engineers to use it?',
    answer: 'No. Describe your business in plain language, add your FAQs and opening hours, and connect the tools you already use. If you want to go deeper, the REST API is there.',
    order: 6,
  },
];

const blogs = [
  {
    title: 'What a good voice agent actually sounds like',
    slug: 'what-a-good-voice-agent-sounds-like',
    description: 'It is not about sounding perfect. It is about knowing when to answer, when to ask, and when to bring in a person.',
    content: `A good voice agent does not try to win a Turing test. It gets the caller to the next step without making them repeat themselves.

That starts with pacing. If the agent answers too fast, people assume they have reached a robot and stop listening. A short pause, a natural confirmation, and one clear question do more than a perfect accent.

The next thing is memory. A useful agent keeps track of what was already said. If someone tells you they are calling about order 4821, the agent should not ask for the order number again.

Finally, it needs to know when to stop. The best handoffs arrive with a transcript and a one-line summary, so the person on your team can pick up the conversation instead of starting a new one.`,
    published: true,
  },
  {
    title: 'A practical checklist before you automate support calls',
    slug: 'support-automation-checklist',
    description: 'The work before launch matters more than the demo. Here is what we ask every team to check first.',
    content: `Before you connect a real phone number, write down the ten questions your team answers most often. Those are the first calls worth automating.

Then decide what a good outcome looks like. Sometimes it is a resolved request. Other times it is a clean handoff with the right context.

Check your opening hours, escalation rules, and the systems your agents use. An agent that cannot see the calendar will not book the appointment.

Last, listen to a few real calls after launch. You will learn more from five minutes of call audio than from a dashboard full of charts.`,
    published: true,
  },
  {
    title: 'Why voice agents finally sound useful',
    slug: 'ai-voice-agents-ready-for-prime-time',
    description: 'Lower latency and better context handling made the difference. Here is what changed for real callers.',
    content: `For years, AI voice agents lived in demo videos. The pause after every question was too long, the answers were stiff, and callers hung up before the agent could help.

That changed when speech-to-text, language models, and voice synthesis started working together with low latency. The agent can now hear the full question, understand the context, and answer in a natural beat.

Latency is only half of it. An agent also needs to know your business: opening hours, policies, product details, and the moment a person should take over.

The teams getting the most from voice AI are not the ones with the flashiest demo. They are the ones that picked a narrow job, measured it, and improved it after listening to real calls.`,
    published: true,
  },
  {
    title: 'How to cut support costs without cutting service quality',
    slug: 'cut-support-costs-without-cutting-quality',
    description: 'A practical way to handle repeat questions while your team keeps the calls that need care and judgment.',
    content: `Every CX leader faces the same question: how do we do more with less?

Voice AI is not about replacing your human team. It is about absorbing the repeat calls, including password resets, order status, and appointment booking, so your team can focus on the conversations that need patience and judgment.

Start with the calls your team can answer in their sleep. Write them down, make sure the agent has the right information, and set a clear handoff rule for everything else.

Measure deflection rate, first-call resolution, and how many transfers arrive with a full transcript. If those numbers look good, the service quality is going up, not down.`,
    published: true,
  },
];

async function upsertFeature(data: (typeof features)[number]) {
  const existing = await prisma.feature.findFirst({ where: { title: data.title } });
  if (existing) {
    await prisma.feature.update({ where: { id: existing.id }, data });
    return 'updated';
  }
  await prisma.feature.create({ data });
  return 'created';
}

async function upsertPlan(data: (typeof plans)[number]) {
  const existing = await prisma.pricingPlan.findFirst({ where: { name: data.name } });
  if (existing) {
    await prisma.pricingPlan.update({ where: { id: existing.id }, data });
    return 'updated';
  }
  await prisma.pricingPlan.create({ data });
  return 'created';
}

async function upsertTestimonial(data: (typeof testimonials)[number]) {
  const existing = await prisma.testimonial.findFirst({
    where: { name: data.name, company: data.company },
  });
  if (existing) {
    await prisma.testimonial.update({ where: { id: existing.id }, data });
    return 'updated';
  }
  await prisma.testimonial.create({ data });
  return 'created';
}

async function upsertFaq(data: (typeof faqs)[number]) {
  const existing = await prisma.faq.findFirst({ where: { question: data.question } });
  if (existing) {
    await prisma.faq.update({ where: { id: existing.id }, data });
    return 'updated';
  }
  await prisma.faq.create({ data });
  return 'created';
}

async function main() {
  const email = env.seedAdminEmail;
  const password = env.seedAdminPassword;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: {
        name: 'Voxa Admin',
        email,
        password: await bcrypt.hash(password, 10),
        role: 'ADMIN',
      },
    });
    console.log(`Seeded admin user: ${email}`);
  } else {
    console.log(`Admin user already exists: ${email}`);
  }

  const featureResults = await Promise.all(features.map(upsertFeature));
  console.log(`Features: ${featureResults.filter((r) => r === 'created').length} created, ${featureResults.filter((r) => r === 'updated').length} updated`);

  const planResults = await Promise.all(plans.map(upsertPlan));
  console.log(`Pricing plans: ${planResults.filter((r) => r === 'created').length} created, ${planResults.filter((r) => r === 'updated').length} updated`);

  const testimonialResults = await Promise.all(testimonials.map(upsertTestimonial));
  console.log(`Testimonials: ${testimonialResults.filter((r) => r === 'created').length} created, ${testimonialResults.filter((r) => r === 'updated').length} updated`);

  const faqResults = await Promise.all(faqs.map(upsertFaq));
  console.log(`FAQs: ${faqResults.filter((r) => r === 'created').length} created, ${faqResults.filter((r) => r === 'updated').length} updated`);

  for (const post of blogs) {
    await prisma.blog.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    });
  }
  console.log(`Blog posts: ${blogs.length} synced`);

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
