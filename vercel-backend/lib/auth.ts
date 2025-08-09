import { VercelRequest, VercelResponse } from '@vercel/node';
import jwt from 'jsonwebtoken';
import { prisma } from './prisma';

export interface AuthenticatedRequest extends VercelRequest {
  user?: any;
}

export async function authenticate(req: AuthenticatedRequest): Promise<boolean> {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return false;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    const user = await prisma.user.findUnique({
      where: { id: decoded.id }
    });

    if (!user || !user.isActive) {
      return false;
    }

    req.user = user;
    return true;
  } catch (error) {
    return false;
  }
}

export function authorize(roles: string[]) {
  return (req: AuthenticatedRequest): boolean => {
    if (!req.user) return false;
    return roles.includes(req.user.role);
  };
}

export function generateToken(id: string): string {
  const secret = process.env.JWT_SECRET || 'fallback_secret';
  return jwt.sign({ id }, secret, { expiresIn: '7d' });
}
