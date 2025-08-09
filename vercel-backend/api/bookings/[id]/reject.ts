import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../../../lib/prisma';
import { corsMiddleware } from '../../../lib/cors';
import { authenticate, authorize, AuthenticatedRequest } from '../../../lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  if (req.method !== 'PATCH') {
    return res.status(405).json({
      status: 'error',
      message: 'Method not allowed'
    });
  }

  try {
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

    const { id } = req.query;
    const { reason } = req.body;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid booking ID'
      });
    }

    // Check if booking exists
    const existingBooking = await prisma.booking.findUnique({
      where: { id }
    });

    if (!existingBooking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      });
    }

    // Update booking status
    const booking = await prisma.booking.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        rejectionReason: reason || 'Rejected by admin',
        updatedAt: new Date()
      },
      include: {
        assignedEmployee: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.status(200).json({
      status: 'success',
      message: 'Booking rejected successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Reject booking error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
}
