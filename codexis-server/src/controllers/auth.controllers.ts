import { Request, Response } from 'express';
import { PrismaClient } from '../generated/prisma';
import { hashPassword, comparePasswords } from '../utils/hash';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { AuthenticatedRequest } from '../types/types';

const prisma = new PrismaClient();

const isProduction = process.env.NODE_ENV === 'production';

const sameSiteValue: 'lax' | 'strict' = isProduction ? 'strict' : 'lax';

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: sameSiteValue,
  path: '/',
};


export const register = async (req: Request, res: Response) => {
  if (!req.body || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const { firstName, lastName, email, password, username } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ message: 'User already exists' });

  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: { firstName, lastName, email, password: hashed, username },
  });

  return res.status(201).json({
    message: 'User created',
    user: { id: user.id, email: user.email },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;


  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await comparePasswords(password, user.password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
console.log('User found:', user);
  const accessToken = signAccessToken(user.id);
  const refreshToken = signRefreshToken(user.id);

  res.cookie('refreshToken', refreshToken, cookieOptions);

  return res.json({ accessToken });
};

export const refresh = async (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.sendStatus(401);

  try {
    const payload = verifyRefreshToken(token) as any;
    const accessToken = signAccessToken(payload.userId);
    return res.json({ accessToken });
  } catch {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

export const logout = async (req: Request, res: Response) => {
  console.log('Cookies on logout:', req.cookies);

  if (!req.cookies.refreshToken) {
    console.warn('No refresh token sent with logout request!');
  }

  res.clearCookie('refreshToken', cookieOptions);

  return res.status(200).json({ message: 'Logged out successfully' });
};

export const me = async (req: AuthenticatedRequest, res: Response) => {
  return res.json({ userId: req.userId });
};
