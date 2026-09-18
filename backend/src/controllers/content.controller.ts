import { ApiError, asyncHandler } from '../middleware/error';

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Minimal structural shape shared by Prisma model delegates. Using `any` keeps
 * the factory assignable to Prisma's own heavily-generic delegate signatures.
 */
type Delegate = {
  findMany(args?: any): Promise<any[]>;
  findUnique(args: any): Promise<any>;
  create(args: any): Promise<any>;
  update(args: any): Promise<any>;
  delete(args: any): Promise<any>;
  count(args?: any): Promise<number>;
};

export const createResourceController = (delegate: Delegate) => ({
  list: asyncHandler(async (_req, res) => {
    const items = await delegate.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(items);
  }),

  get: asyncHandler(async (req, res, next) => {
    const item = await delegate.findUnique({ where: { id: Number(req.params.id) } });
    if (!item) return next(new ApiError(404, 'Resource not found'));
    res.json(item);
  }),

  create: asyncHandler(async (req, res) => {
    const item = await delegate.create({ data: req.body });
    res.status(201).json(item);
  }),

  update: asyncHandler(async (req, res) => {
    const item = await delegate.update({ where: { id: Number(req.params.id) }, data: req.body });
    res.json(item);
  }),

  remove: asyncHandler(async (req, res) => {
    await delegate.delete({ where: { id: Number(req.params.id) } });
    res.status(204).end();
  }),
});