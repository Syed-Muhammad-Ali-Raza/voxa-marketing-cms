import { env } from '../config/env';
import { ApiError, asyncHandler } from '../middleware/error';
import { ask, indexAll, type ChatTurn } from '../services/rag.service';

export const chatController = {
  ask: asyncHandler(async (req, res, next) => {
    if (!env.ragEnabled) return next(new ApiError(503, 'The AI assistant is currently disabled'));
    const { message, history } = req.body as { message: string; history?: ChatTurn[] };
    const result = await ask(message, history ?? []);
    res.json(result);
  }),

  reindex: asyncHandler(async (_req, res) => {
    const chunks = await indexAll();
    res.json({ ok: true, chunks });
  }),
};
