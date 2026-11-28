import { Role } from '@prisma/client';
import { Router } from 'express';
import { z } from 'zod';
import { aiController } from '../controllers/ai.controller';
import { blogController } from '../controllers/blog.controller';
import { chatController } from '../controllers/chat.controller';
import { contactController } from '../controllers/contact.controller';
import { createResourceController } from '../controllers/content.controller';
import { llmController } from '../controllers/llm.controller';
import { statsController } from '../controllers/stats.controller';
import { authorize, requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { blogSchema, blogUpdateSchema } from '../validators/blog.validator';
import { faqSchema, featureSchema, pricingSchema, testimonialSchema } from '../validators/content.validator';
import { prisma } from '../lib/prisma';

const router = Router();
router.use(requireAdmin);

/** Mounts a full admin CRUD API for a simple resource using a shared controller + zod schema. */
const resource = (
  delegate: any,
  schema: z.ZodObject<any, any, any, any>,
  path: string,
  indexKind?: 'feature' | 'pricing' | 'faq',
) => {
  const ctrl = createResourceController(delegate, indexKind);
  router.get(`/${path}`, ctrl.list);
  router.get(`/${path}/:id`, ctrl.get);
  router.post(`/${path}`, validate(schema), ctrl.create);
  router.patch(`/${path}/:id`, validate(schema.partial()), ctrl.update);
  router.delete(`/${path}/:id`, ctrl.remove);
};

router.get('/stats', statsController);

// AI assistant index and automation
router.get('/ai/status', aiController.status);
router.post('/reindex', chatController.reindex);
router.post('/ai/blog-ideas', aiController.generateIdeas);
router.get('/ai/blog/:id', aiController.getBlogIdeas);
router.post('/ai/blog/:id', aiController.generateBlogIdeas);
router.patch('/ai/blog/:id', aiController.saveBlogIdeas);

// AI assistant LLM model selection
router.get('/llm/models', llmController.list);
router.post('/llm/model', authorize(Role.ADMIN), llmController.save);

// Blog routes
router.get('/blogs', blogController.listAll);
router.get('/blogs/:id', blogController.getById);
router.post('/blogs', validate(blogSchema), blogController.create);
router.patch('/blogs/:id', validate(blogUpdateSchema), blogController.update);
router.delete('/blogs/:id', blogController.remove);

// Generic CMS resources
resource(prisma.feature, featureSchema, 'features', 'feature');
resource(prisma.pricingPlan, pricingSchema, 'pricing', 'pricing');
resource(prisma.testimonial, testimonialSchema, 'testimonials');
resource(prisma.faq, faqSchema, 'faqs', 'faq');

// Contact submissions
router.get('/messages', contactController.list);
router.patch('/messages/:id', validate(z.object({ read: z.boolean() })), contactController.toggleRead);
router.delete('/messages/:id', contactController.remove);

export default router;