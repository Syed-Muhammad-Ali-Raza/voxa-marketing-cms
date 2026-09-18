import { NextFunction, Request, RequestHandler, Response } from 'express';
import { Prisma } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const notFound: RequestHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

const isKnownRequestError = (err: unknown): err is PrismaClientKnownRequestError =>
  err instanceof PrismaClientKnownRequestError;

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status =
    err instanceof ApiError
      ? err.status
      : isKnownRequestError(err) && err.code === 'P2025'
        ? 404
        : 500;
  const message = err instanceof Error ? err.message : 'Something went wrong';

  if (status >= 500) console.error(err);

  res.status(status).json({ error: message });
};

export const asyncHandler =
  <T extends RequestHandler>(fn: T) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);