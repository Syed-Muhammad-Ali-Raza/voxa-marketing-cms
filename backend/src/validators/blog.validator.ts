import { z } from 'zod';

const optionalImage = z.preprocess((v) => (typeof v === 'string' && v.trim() === '' ? null : v), z.string().url('Invalid image URL').nullable().optional());

export const blogSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters'),
  slug: z
    .string()
    .trim()
    .min(3)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase, e.g. my-blog-post')
    .optional(),
  description: z.string().trim().min(10, 'Description must be at least 10 characters'),
  content: z.string().trim().min(20, 'Content must be at least 20 characters'),
  image: optionalImage,
  published: z.boolean().default(false),
});

export const blogUpdateSchema = blogSchema.partial();

export const slugify = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');