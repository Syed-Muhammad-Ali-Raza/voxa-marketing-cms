import { z } from 'zod';
import { ApiError, asyncHandler } from '../middleware/error';
import { prisma } from '../lib/prisma';
import { aiStore, generateBlogIdeas } from '../services/ai.service';
import { aiStatus } from '../services/rag.service';

const draftSchema = z.object({
  title: z.string().trim().min(3),
  description: z.string().trim().optional().default(''),
  content: z.string().trim().min(20),
});

const ideasSchema = z.object({
  description: z.string().trim().min(10).max(180),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  slugs: z.array(z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).min(1),
  tags: z.array(z.string().trim().min(2).max(30)).min(1),
  summary: z.string().trim().min(20).max(400),
  source: z.enum(['generated', 'rules']).optional(),
});

const readId = (value: string | string[]): number => {
  const id = Number(Array.isArray(value) ? value[0] : value);
  if (!Number.isInteger(id) || id <= 0) throw new ApiError(400, 'Invalid post id');
  return id;
};

export const aiController = {
  status: asyncHandler(async (_req, res) => {
    res.json(await aiStatus());
  }),

  generateIdeas: asyncHandler(async (req, res, next) => {
    const parsed = draftSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0]?.message ?? 'Invalid blog draft'));
    }
    res.json(await generateBlogIdeas(parsed.data));
  }),

  getBlogIdeas: asyncHandler(async (req, res) => {
    const ideas = await aiStore.getBlogIdeas(readId(req.params.id));
    res.json({ ideas });
  }),

  generateBlogIdeas: asyncHandler(async (req, res, next) => {
    const id = readId(req.params.id);
    const blog = await prisma.blog.findUnique({ where: { id } });
    if (!blog) return next(new ApiError(404, 'Blog post not found'));

    const ideas = await generateBlogIdeas(blog);
    await aiStore.saveBlogIdeas(id, ideas);
    res.json(ideas);
  }),

  saveBlogIdeas: asyncHandler(async (req, res, next) => {
    const id = readId(req.params.id);
    const blog = await prisma.blog.findUnique({ where: { id } });
    if (!blog) return next(new ApiError(404, 'Blog post not found'));

    const parsed = ideasSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0]?.message ?? 'Invalid AI suggestions'));
    }
    const ideas = { ...parsed.data, source: parsed.data.source ?? ('rules' as const) };
    await aiStore.saveBlogIdeas(id, ideas);
    res.json(ideas);
  }),
};
