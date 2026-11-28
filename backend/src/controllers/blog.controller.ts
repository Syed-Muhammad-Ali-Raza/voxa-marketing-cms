import { Blog } from '@prisma/client';
import { ApiError, asyncHandler } from '../middleware/error';
import { prisma } from '../lib/prisma';
import { aiStore } from '../services/ai.service';
import { syncResource } from '../services/rag.service';
import { slugify } from '../validators/blog.validator';

const asString = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const asNullableImage = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);
const syncBlog = async (id: number) => {
  try {
    await syncResource('blog', id);
  } catch (error) {
    console.error(`RAG sync failed for blog #${id}:`, error);
  }
};

export const blogController = {
  listPublished: asyncHandler(async (_req, res) => {
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(blogs);
  }),

  getBySlug: asyncHandler(async (req, res, next) => {
    const blog = await prisma.blog.findFirst({
      where: { slug: asString(req.params.slug), published: true },
    });
    if (!blog) return next(new ApiError(404, 'Blog post not found'));
    res.json(blog);
  }),

  listAll: asyncHandler(async (_req, res) => {
    const blogs = await prisma.blog.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(blogs);
  }),

  getById: asyncHandler(async (req, res, next) => {
    const blog = await prisma.blog.findUnique({ where: { id: Number(req.params.id) } });
    if (!blog) return next(new ApiError(404, 'Blog post not found'));
    res.json(blog);
  }),

  create: asyncHandler(async (req, res, next) => {
    const { title, slug: rawSlug, description, content, image, published } = req.body;
    const slug = asString(rawSlug) || slugify(asString(title));

    const existing = await prisma.blog.findUnique({ where: { slug } });
    if (existing) return next(new ApiError(409, 'A post with this slug already exists'));

    const blog = await prisma.blog.create({
      data: {
        title: asString(title),
        slug,
        description: asString(description),
        content: asString(content),
        image: asNullableImage(image),
        published: published ?? false,
      },
    });
    await syncBlog(blog.id);
    res.status(201).json(blog);
  }),

  update: asyncHandler(async (req, res, next) => {
    const id = Number(req.params.id);
    const { title, slug: rawSlug, description, content, image, published } = req.body;
    const data: Partial<Blog> = {};

    if (title !== undefined) data.title = asString(title);
    if (description !== undefined) data.description = asString(description);
    if (content !== undefined) data.content = asString(content);
    if (image !== undefined) data.image = asNullableImage(image);
    if (published !== undefined) data.published = !!published;

    if (rawSlug !== undefined) {
      const slug = asString(rawSlug);
      const existing = await prisma.blog.findFirst({ where: { slug, NOT: { id } } });
      if (existing) return next(new ApiError(409, 'A post with this slug already exists'));
      data.slug = slug;
    }

    const blog = await prisma.blog.update({ where: { id }, data });
    await syncBlog(id);
    res.json(blog);
  }),

  remove: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    await prisma.blog.delete({ where: { id } });
    void aiStore.deleteBlogIdeas(id).catch((error) => console.error(`AI cleanup failed for blog #${id}:`, error));
    await syncBlog(id);
    res.status(204).end();
  }),
};