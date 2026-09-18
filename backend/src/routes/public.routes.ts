import { Router } from 'express';
import { blogController } from '../controllers/blog.controller';
import { chatController } from '../controllers/chat.controller';
import { contactController } from '../controllers/contact.controller';
import { createResourceController } from '../controllers/content.controller';
import { validate } from '../middleware/validate';
import { chatSchema } from '../validators/chat.validator';
import { contactSchema } from '../validators/contact.validator';
import { prisma } from '../lib/prisma';

const router = Router();

const features = createResourceController(prisma.feature);
const pricing = createResourceController(prisma.pricingPlan);
const testimonials = createResourceController(prisma.testimonial);
const faqs = createResourceController(prisma.faq);

router.get('/blogs', blogController.listPublished);
router.get('/blogs/:slug', blogController.getBySlug);

router.get('/features', features.list);
router.get('/pricing', pricing.list);
router.get('/testimonials', testimonials.list);
router.get('/faqs', faqs.list);

router.post('/contact', validate(contactSchema), contactController.submit);
router.post('/chat', validate(chatSchema), chatController.ask);

export default router;