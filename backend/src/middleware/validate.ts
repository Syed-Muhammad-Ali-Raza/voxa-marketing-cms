import { NextFunction, Request, RequestHandler, Response } from 'express';
import { ZodSchema } from 'zod';
import { ApiError } from './error';

export const validate =
  (schema: ZodSchema): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const first = result.error.errors[0];
      next(new ApiError(400, first ? `${first.path.join('.') || 'input'} ${first.message}` : 'Invalid input'));
      return;
    }
    req.body = result.data;
    next();
  };