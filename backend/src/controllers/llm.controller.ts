import { z } from 'zod';
import { llmEnabled } from '../config/env';
import { ApiError, asyncHandler } from '../middleware/error';
import { getLlmModel, listLlmModels, setLlmModel } from '../services/llm.service';

const modelSchema = z.object({ model: z.string().trim().min(1, 'Model is required') });

export const llmController = {
  /** GET: list current model + candidate free models for the admin dropdown. */
  list: asyncHandler(async (_req, res) => {
    const [current, models] = await Promise.all([getLlmModel(), listLlmModels()]);
    res.json({ current, enabled: llmEnabled, models });
  }),

  /** POST: persist the admin-chosen generation model. */
  save: asyncHandler(async (req, res, next) => {
    const parsed = modelSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0]?.message ?? 'Invalid model'));
    }
    const models = await listLlmModels();
    if (!models.some((model) => model.id === parsed.data.model)) {
      return next(new ApiError(400, 'Model is not in the available catalog'));
    }
    await setLlmModel(parsed.data.model);
    res.json({ ok: true, current: parsed.data.model });
  }),
};