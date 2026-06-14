import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET!;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not set');
}

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}

/**
 * Extract and verify the Bearer token from a Next.js request.
 * Returns the decoded payload or null if missing/invalid.
 */
export function getAuthUser(request: NextRequest): JwtPayload | null {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7);
    return verifyToken(token);
  } catch {
    return null;
  }
}

/**
 * Returns a 401 JSON response.
 */
export function unauthorized(message = 'Unauthorized') {
  return Response.json({ success: false, message }, { status: 401 });
}

/**
 * Returns a 403 JSON response.
 */
export function forbidden(message = 'Forbidden') {
  return Response.json({ success: false, message }, { status: 403 });
}
