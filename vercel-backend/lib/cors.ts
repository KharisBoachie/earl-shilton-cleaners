import { VercelRequest, VercelResponse } from '@vercel/node';

export function corsMiddleware(req: VercelRequest, res: VercelResponse) {
  // Set CORS headers
  const allowedOrigins = process.env.NODE_ENV === 'production' 
    ? ['https://earlshiltoncleaners.co.uk', 'https://www.earlshiltoncleaners.co.uk']
    : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'];

  const origin = req.headers.origin as string;
  
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,PATCH,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return true;
  }
  
  return false;
}
