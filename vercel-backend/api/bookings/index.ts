import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../../lib/prisma';
import { corsMiddleware } from '../../lib/cors';
import { authenticate, authorize, AuthenticatedRequest } from '../../lib/auth';
import { sendBookingConfirmation, sendAdminNotification } from '../../utils/emailService';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  if (req.method === 'POST') {
    // Create new booking (public endpoint)
    try {
      const bookingData = req.body;

      // Validate required fields
      const requiredFields = ['customerName', 'customerEmail', 'customerPhone', 'serviceType', 'propertyType', 'preferredDate', 'preferredTime', 'urgencyLevel'];
      const missingFields = requiredFields.filter(field => !bookingData[field]);

      if (missingFields.length > 0) {
        return res.status(400).json({
          status: 'error',
          message: `Missing required fields: ${missingFields.join(', ')}`
        });
      }

      // Create booking
      const booking = await prisma.booking.create({
        data: {
          ...bookingData,
          status: 'PENDING',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      });

      // Send confirmation email to customer
      try {
        await sendBookingConfirmation(
          bookingData.customerEmail,
          bookingData.customerName,
          bookingData
        );
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError);
      }

      // Send notification to admin
      try {
        await sendAdminNotification(bookingData);
      } catch (emailError) {
        console.error('Failed to send admin notification:', emailError);
      }

      res.status(201).json({
        status: 'success',
        message: 'Booking created successfully',
        data: { booking }
      });
    } catch (error) {
      console.error('Create booking error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  } else if (req.method === 'GET') {
    // Get all bookings (admin only)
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

      const { status, serviceType, page = '1', limit = '10' } = req.query;
      
      const where: any = {};
      if (status) where.status = status;
      if (serviceType) where.serviceType = serviceType;

      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
      const take = parseInt(limit as string);

      const [bookings, total] = await Promise.all([
        prisma.booking.findMany({
          where,
          include: {
            assignedEmployee: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take
        }),
        prisma.booking.count({ where })
      ]);

      res.status(200).json({
        status: 'success',
        data: {
          bookings,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total,
            pages: Math.ceil(total / parseInt(limit as string))
          }
        }
      });
    } catch (error) {
      console.error('Get bookings error:', error);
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
