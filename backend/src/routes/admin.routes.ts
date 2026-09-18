import { Router } from 'express';
import { z } from 'zod';
import { blogController } from '../controllers/blog.controller';
import { chatController } from '../controllers/chat.controller';
import { contactController } from '../controllers/contact.controller';
import { createResourceController } from '../controllers/content.controller';
import { llmController } from '../controllers/llm.controller';
import { statsController } from '../controllers/stats.controller';
import { requireAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { blogSchema, blogUpdateSchema } from '../validators/blog.validator';
import { faqSchema, featureSchema, pricingSchema, testimonialSchema } from '../validators/content.validator';
import { prisma } from '../lib/prisma';

const router = Router();
router.use(requireAdmin);

/** Mounts a full admin CRUD API for a simple resource using a shared controller + zod schema. */
const resource = (delegate: any, schema: z.ZodObject<any, any, any, any>, path: string) => {
  const ctrl = createResourceController(delegate);
  router.get(`/${path}`, ctrl.list);
  router.get(`/${path}/:id`, ctrl.get);
  router.post(`/${path}`, validate(schema), ctrl.create);
  router.patch(`/${path}/:id`, validate(schema.partial()), ctrl.update);
  router.delete(`/${path}/:id`, ctrl.remove);
};

router.get('/stats', statsController);

// AI assistant index
router.post('/reindex', chatController.reindex);

// AI assistant LLM model selection
router.get('/llm/models', llmController.list);
router.post('/llm/model', llmController.save);

// Blog routes
router.get('/blogs', blogController.listAll);
router.get('/blogs/:id', blogController.getById);
router.post('/blogs', validate(blogSchema), blogController.create);
router.patch('/blogs/:id', validate(blogUpdateSchema), blogController.update);
router.delete('/blogs/:id', blogController.remove);

// Generic CMS resources
resource(prisma.feature, featureSchema, 'features');
resource(prisma.pricingPlan, pricingSchema, 'pricing');
resource(prisma.testimonial, testimonialSchema, 'testimonials');
resource(prisma.faq, faqSchema, 'faqs');

// Contact submissions
router.get('/messages', contactController.list);
router.patch('/messages/:id', contactController.toggleRead);
router.delete('/messages/:id', contactController.remove);

export default router;