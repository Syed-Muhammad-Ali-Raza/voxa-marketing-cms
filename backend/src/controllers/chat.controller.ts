import { env } from '../config/env';
import { ApiError, asyncHandler } from '../middleware/error';
import { ask, indexAll } from '../services/rag.service';

export const chatController = {
  ask: asyncHandler(async (req, res, next) => {
    if (!env.ragEnabled) return next(new ApiError(503, 'The AI assistant is currently disabled'));
    const result = await ask(req.body.message as string);
    res.json(result);
  }),

  reindex: asyncHandler(async (_req, res) => {
    const chunks = await indexAll();
    res.json({ ok: true, chunks });
  }),
};