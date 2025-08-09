import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../../lib/prisma';
import { corsMiddleware } from '../../lib/cors';
import { authenticate, authorize, AuthenticatedRequest } from '../../lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  if (req.method === 'POST') {
    // Create new review (public endpoint)
    try {
      const reviewData = req.body;

      // Validate required fields
      const requiredFields = ['customerName', 'customerEmail', 'rating', 'comment'];
      const missingFields = requiredFields.filter(field => !reviewData[field]);

      if (missingFields.length > 0) {
        return res.status(400).json({
          status: 'error',
          message: `Missing required fields: ${missingFields.join(', ')}`
        });
      }

      // Validate rating
      if (reviewData.rating < 1 || reviewData.rating > 5) {
        return res.status(400).json({
          status: 'error',
          message: 'Rating must be between 1 and 5'
        });
      }

      // Create review
      const review = await prisma.review.create({
        data: {
          ...reviewData,
          status: 'PENDING',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      });

      res.status(201).json({
        status: 'success',
        message: 'Review submitted successfully. It will be published after approval.',
        data: { review }
      });
    } catch (error) {
      console.error('Create review error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  } else if (req.method === 'GET') {
    try {
      const { status, featured, page = '1', limit = '10', public: isPublic } = req.query;

      if (isPublic === 'true') {
        // Public endpoint - only return approved reviews
        const where: any = { isApproved: true };
        if (featured === 'true') where.isFeatured = true;

        const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
        const take = parseInt(limit as string);

        const [reviews, total] = await Promise.all([
          prisma.review.findMany({
            where,
            select: {
              id: true,
              customerName: true,
              rating: true,
              comment: true,
              serviceType: true,
              isFeatured: true,
              createdAt: true
            },
            orderBy: { createdAt: 'desc' },
            skip,
            take
          }),
          prisma.review.count({ where })
        ]);

        res.status(200).json({
          status: 'success',
          data: {
            reviews,
            pagination: {
              page: parseInt(page as string),
              limit: parseInt(limit as string),
              total,
              pages: Math.ceil(total / parseInt(limit as string))
            }
          }
        });
      } else {
        // Admin endpoint - authentication required
        const authReq = req as AuthenticatedRequest;
        const isAuthenticated = await authenticate(authReq);

        if (!isAuthenticated) {
          return res.status(401).json({
            status: 'error',
            message: 'Not authenticated'
          });
        }

        if (!authorize(['ADMIN'])(authReq)) {
          return res.status(403).json({
            status: 'error',
            message: 'Access denied. Admin role required.'
          });
        }

        const where: any = {};
        if (status === 'PENDING') where.isApproved = false;
        else if (status === 'APPROVED') where.isApproved = true;
        if (featured === 'true') where.isFeatured = true;

        const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
        const take = parseInt(limit as string);

        const [reviews, total] = await Promise.all([
          prisma.review.findMany({
            where,
            include: {
                          respondedBy: {
              select: {
                id: true,
                name: true
              }
            }
            },
            orderBy: { createdAt: 'desc' },
            skip,
            take
          }),
          prisma.review.count({ where })
        ]);

        res.status(200).json({
          status: 'success',
          data: {
            reviews,
            pagination: {
              page: parseInt(page as string),
              limit: parseInt(limit as string),
              total,
              pages: Math.ceil(total / parseInt(limit as string))
            }
          }
        });
      }
    } catch (error) {
      console.error('Get reviews error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  } else {
    res.status(405).json({
      status: 'error',
      message: 'Method not allowed'
    });
  }
}
