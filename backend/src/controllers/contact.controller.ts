import { asyncHandler } from '../middleware/error';
import { prisma } from '../lib/prisma';

export const contactController = {
  submit: asyncHandler(async (req, res) => {
    const message = await prisma.contactMessage.create({ data: req.body });
    res.status(201).json(message);
  }),

  list: asyncHandler(async (_req, res) => {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(messages);
  }),

  toggleRead: asyncHandler(async (req, res) => {
    const message = await prisma.contactMessage.update({
      where: { id: Number(req.params.id) },
      data: { read: !!req.body.read },
    });
    res.json(message);
  }),

  remove: asyncHandler(async (req, res) => {
    await prisma.contactMessage.delete({ where: { id: Number(req.params.id) } });
    res.status(204).end();
  }),
};