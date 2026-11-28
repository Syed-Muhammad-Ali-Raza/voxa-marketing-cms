import { asyncHandler } from '../middleware/error';
import { prisma } from '../lib/prisma';
import { aiStore, analyzeContact, classifyContactRules, type ContactAnalysis } from '../services/ai.service';

export const contactController = {
  submit: asyncHandler(async (req, res) => {
    const message = await prisma.contactMessage.create({ data: req.body });
    const analysis: ContactAnalysis = await analyzeContact(message.message);
    await aiStore
      .saveContactAnalysis(message.id, analysis)
      .catch((error) => console.error(`AI analysis save failed for message #${message.id}:`, error));
    res.status(201).json({ ...message, analysis });
  }),

  list: asyncHandler(async (_req, res) => {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
    const analyses = await aiStore.getContactAnalyses();
    res.json(
      messages.map((message: { id: number; message: string }) => ({
        ...message,
        analysis: analyses.get(message.id) ?? classifyContactRules(message.message),
      })),
    );
  }),

  toggleRead: asyncHandler(async (req, res) => {
    const message = await prisma.contactMessage.update({
      where: { id: Number(req.params.id) },
      data: { read: !!req.body.read },
    });
    res.json(message);
  }),

  remove: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    await prisma.contactMessage.delete({ where: { id } });
    await aiStore.deleteContactAnalysis(id).catch((error) => console.error(`AI cleanup failed for message #${id}:`, error));
    res.status(204).end();
  }),
};
