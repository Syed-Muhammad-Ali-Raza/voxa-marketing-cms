import { ApiError, asyncHandler } from '../middleware/error';
import { syncResource, type IndexableResource } from '../services/rag.service';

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

const sync = async (kind: IndexableResource | undefined, id: number) => {
  if (!kind) return;
  try {
    await syncResource(kind, id);
  } catch (error) {
    console.error(`RAG sync failed for ${kind} #${id}:`, error);
  }
};

export const createResourceController = (delegate: Delegate, indexKind?: IndexableResource) => ({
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
    await sync(indexKind, item.id);
    res.status(201).json(item);
  }),

  update: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const item = await delegate.update({ where: { id }, data: req.body });
    await sync(indexKind, id);
    res.json(item);
  }),

  remove: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    await delegate.delete({ where: { id } });
    await sync(indexKind, id);
    res.status(204).end();
  }),
});
