import { asyncHandler } from '../middleware/error';
import { prisma } from '../lib/prisma';

export const statsController = asyncHandler(async (_req, res) => {
  const [blogs, features, pricing, testimonials, faqs, messages, unread] = await Promise.all([
    prisma.blog.count(),
    prisma.feature.count(),
    prisma.pricingPlan.count(),
    prisma.testimonial.count(),
    prisma.faq.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
  ]);

  res.json({ blogs, features, pricing, testimonials, faqs, messages, unread });
});