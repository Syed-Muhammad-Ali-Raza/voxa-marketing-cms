import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { env } from '../src/config/env';

const prisma = new PrismaClient();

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
    console.log(`✓ Seeded admin user: ${email}`);
  } else {
    console.log(`- Admin user already exists: ${email}`);
  }

  const featureCount = await prisma.feature.count();
  if (featureCount === 0) {
    await prisma.feature.createMany({
      data: [
        {
          title: 'Natural Conversations',
          description: 'LLM-powered voice agents that understand context, intent and tone, and respond like a human.',
          icon: 'MessageSquareText',
          order: 1,
        },
        {
          title: '24/7 Availability',
          description: 'Never miss a call again. Voxa answers every customer, every time, around the clock.',
          icon: 'Clock3',
          order: 2,
        },
        {
          title: 'Seamless Human Handoff',
          description: 'When a conversation needs a human touch, transfer live with full context in one click.',
          icon: 'UsersRound',
          order: 3,
        },
        {
          title: 'Omnichannel Voice',
          description: 'Deploy over phone, web and WhatsApp. Your voice agent works wherever your customers are.',
          icon: 'Share2',
          order: 4,
        },
        {
          title: 'Built-in Analytics',
          description: 'Track calls, sentiment, conversion and cost per interaction on a beautiful live dashboard.',
          icon: 'BarChart3',
          order: 5,
        },
        {
          title: 'Enterprise Security',
          description: 'SOC 2 ready, GDPR compliant and fully encrypted. Your data stays yours, always.',
          icon: 'ShieldCheck',
          order: 6,
        },
      ],
    });
    console.log('✓ Seeded 6 features');
  }

  const planCount = await prisma.pricingPlan.count();
  if (planCount === 0) {
    await prisma.pricingPlan.createMany({
      data: [
        {
          name: 'Starter',
          price: 29,
          period: 'month',
          description: 'For small teams testing the waters of AI voice.',
          features: ['200 call minutes / month', '1 voice agent', 'Basic analytics', 'Email support', 'Website + phone channels'],
          popular: false,
        },
        {
          name: 'Growth',
          price: 99,
          period: 'month',
          description: 'For growing businesses that live on the phone.',
          features: ['2,000 call minutes / month', '5 voice agents', 'Advanced analytics', 'Priority support', 'Custom voices', 'Human handoff'],
          popular: true,
        },
        {
          name: 'Enterprise',
          price: 499,
          period: 'month',
          description: 'For organizations with complex, high-volume needs.',
          features: ['Unlimited call minutes', 'Unlimited agents', 'Custom LLM fine-tuning', 'Dedicated success manager', 'SSO & audit logs', 'SLA'],
          popular: false,
        },
      ],
    });
    console.log('✓ Seeded 3 pricing plans');
  }

  const testimonialCount = await prisma.testimonial.count();
  if (testimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          name: 'Sarah Mitchell',
          role: 'Head of CX',
          company: 'Northwind Retail',
          quote: 'Voxa answers 40% of our inbound calls before a human ever picks up. Our CSAT is actually up 12 points.',
          rating: 5,
        },
        {
          name: 'David Chen',
          role: 'Founder & CEO',
          company: 'Loopback Logistics',
          quote: 'We went from missing 30 calls a day to answering every single one. Setup took an afternoon.',
          rating: 5,
        },
        {
          name: 'Amara Okafor',
          role: 'Ops Director',
          company: 'BrightPath Clinics',
          quote: 'Scheduling appointments over the phone used to eat half our day. Voxa handles it end to end now.',
          rating: 5,
        },
      ],
    });
    console.log('✓ Seeded 3 testimonials');
  }

  const faqCount = await prisma.faq.count();
  if (faqCount === 0) {
    await prisma.faq.createMany({
      data: [
        { question: 'How fast can I deploy my first voice agent?', answer: 'Most customers deploy a production-grade agent in under a day. You can test a demo agent live right after creating your account.', order: 1 },
        { question: 'What does Voxa cost?', answer: 'Plans start at $29/month for 200 call minutes. Every plan includes a free trial, with no credit card required to get started.', order: 2 },
        { question: 'Which channels does Voxa support?', answer: 'Voxa runs on traditional phone lines, your website and WhatsApp. A single agent can handle all three simultaneously.', order: 3 },
        { question: 'Can Voxa hand off to a human?', answer: 'Yes. When a caller asks for a person or the agent detects a complex situation, it transfers the call with full conversation context.', order: 4 },
        { question: 'Is my customer data safe?', answer: 'Absolutely. Voxa is SOC 2 Type II compliant, GDPR-ready, and all audio and transcripts are encrypted in transit and at rest.', order: 5 },
        { question: 'Do I need engineers to use it?', answer: 'No. Build agents from a friendly visual builder with our official OpenAI, Azure and Anthropic LLM integrations, with no code required.', order: 6 },
      ],
    });
    console.log('✓ Seeded 6 FAQs');
  }

  const blogCount = await prisma.blog.count();
  if (blogCount === 0) {
    await prisma.blog.createMany({
      data: [
        {
          title: 'AI voice agents are ready for prime time',
          slug: 'ai-voice-agents-ready-for-prime-time',
          description: 'The technology has crossed the valley. Here is why 2026 is the year AI voice agents became mainstream.',
          content:
            'For years, AI voice agents lived in the demo lab. Latency was painful, accuracy was patchy and the "uncanny valley" made them unusable in a client-facing role.\n\nThat has changed. Modern LLMs combined with low-latency speech-to-text and text-to-speech stacks now deliver conversations that feel genuinely human.\n\nIn this post we unpack the three shifts that made production voice agents possible: latency, accuracy, and cost, and what that means for your support and sales teams.',
          image: null,
          published: true,
        },
        {
          title: 'How to cut support costs without cutting service quality',
          slug: 'cut-support-costs-without-cutting-quality',
          description: 'A practical playbook for using voice AI to absorb volume while your agents focus on the calls that matter.',
          content:
            'Every CX leader faces the same question: how do we do more with less?\n\nVoice AI is not about replacing your human team. It is about absorbing the repetitive 60% of inbound volume, including password resets, order status, and appointment booking, so humans can focus on complex, high-value conversations.\n\nWe walk through a simple framework for measuring deflection rate, and a five-step plan to roll out an automated layer without degrading your existing experience.',
          image: null,
          published: true,
        },
      ],
    });
    console.log('✓ Seeded 2 blog posts');
  }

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