import { VercelRequest, VercelResponse } from '@vercel/node';
import { corsMiddleware } from '../lib/cors';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  if (req.method !== 'GET') {
    return res.status(405).json({
      status: 'error',
      message: 'Method not allowed'
    });
  }

  res.status(200).json({
    status: 'success',
    message: 'Earl Shilton Cleaners API is running on Vercel',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'production'
  });
}
