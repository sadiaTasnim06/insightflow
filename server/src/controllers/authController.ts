import { Response } from 'express';
import bcrypt from 'bcrypt';
import { User } from '../models/User.js';
import { AuthRequest, signToken, setAuthCookie, clearAuthCookie } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';

const toUserResponse = (user: { _id: { toString(): string }; email: string; name: string; role: string; createdAt: Date }) => ({
  id: user._id.toString(),
  email: user.email,
  name: user.name,
  role: user.role,
  createdAt: user.createdAt,
});

export const register = async (req: AuthRequest, res: Response) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError(409, 'Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email: email.toLowerCase(), passwordHash });

  const token = signToken(user._id.toString());
  setAuthCookie(res, token);

  res.status(201).json({ user: toUserResponse(user), token });
};

export const login = async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError(401, 'Invalid email or password');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'Invalid email or password');
  }

  const token = signToken(user._id.toString());
  setAuthCookie(res, token);

  res.json({ user: toUserResponse(user), token });
};

export const logout = async (_req: AuthRequest, res: Response) => {
  clearAuthCookie(res);
  res.json({ message: 'Logged out' });
};

export const me = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    throw new AppError(401, 'Not authenticated');
  }
  res.json({ user: toUserResponse(req.user) });
};
