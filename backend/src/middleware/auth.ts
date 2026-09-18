import { NextFunction, Request, RequestHandler, Response } from 'express';
import { Role } from '@prisma/client';
import { ApiError } from './error';
import { verifyToken } from '../lib/jwt';
import { prisma } from '../lib/prisma';

export const protect: RequestHandler = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new ApiError(401, 'Not authenticated');
    }

    const payload = verifyToken(header.slice(7));
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, name: true, email: true, role: true },
    });

    if (!user) {
      throw new ApiError(401, 'Account no longer exists');
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

export const authorize =
  (...roles: Role[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      next(new ApiError(403, 'Forbidden'));
      return;
    }
    next();
  };

export const requireAdmin: RequestHandler[] = [protect, authorize(Role.ADMIN, Role.EDITOR)];