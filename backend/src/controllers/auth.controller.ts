import { ApiError, asyncHandler } from '../middleware/error';
import { signToken } from '../lib/jwt';
import { comparePassword, hashPassword } from '../lib/password';
import { prisma } from '../lib/prisma';

const serializeUser = (user: { id: number; name: string; email: string; role: string }) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const register = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return next(new ApiError(409, 'An account with this email already exists'));

  const user = await prisma.user.create({
    data: { name, email, password: await hashPassword(password), role: 'ADMIN' },
  });

  res.status(201).json({
    token: signToken({ sub: user.id, email: user.email }),
    user: serializeUser(user),
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await comparePassword(password, user.password))) {
    return next(new ApiError(401, 'Invalid email or password'));
  }

  res.json({
    token: signToken({ sub: user.id, email: user.email }),
    user: serializeUser(user),
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json(req.user);
});