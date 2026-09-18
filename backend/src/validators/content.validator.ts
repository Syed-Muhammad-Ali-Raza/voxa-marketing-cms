import { z } from 'zod';

export const featureSchema = z.object({
  title: z.string().trim().min(2),
  description: z.string().trim().min(5),
  icon: z.string().trim().min(1).optional(),
  order: z.number().int().min(0).default(0),
});

export const pricingSchema = z.object({
  name: z.string().trim().min(2),
  price: z.number().nonnegative(),
  period: z.string().trim().default('month'),
  description: z.string().trim().min(5),
  features: z.array(z.string().trim()).default([]),
  popular: z.boolean().default(false),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2),
  role: z.string().trim().min(2),
  company: z.string().trim().min(2),
  quote: z.string().trim().min(10),
  avatar: z.string().url().nullable().optional(),
  rating: z.number().int().min(1).max(5).default(5),
});

export const faqSchema = z.object({
  question: z.string().trim().min(3),
  answer: z.string().trim().min(5),
  order: z.number().int().min(0).default(0),
});