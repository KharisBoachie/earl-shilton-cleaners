import { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from '../../lib/prisma';
import { corsMiddleware } from '../../lib/cors';
import { authenticate, authorize, AuthenticatedRequest } from '../../lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  if (req.method !== 'GET') {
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

    // Get current date and 30 days ago
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Get overview statistics
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      totalReviews,
      pendingReviews,
      approvedReviews,
      totalEmployees,
      activeEmployees,
      recentBookings,
      monthlyBookings
    ] = await Promise.all([
      // Booking statistics
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'PENDING' } }),
      prisma.booking.count({ where: { status: 'CONFIRMED' } }),
      prisma.booking.count({ where: { status: 'COMPLETED' } }),
      prisma.booking.count({ where: { status: 'CANCELLED' } }),

      // Review statistics
      prisma.review.count(),
      prisma.review.count({ where: { isApproved: false } }),
      prisma.review.count({ where: { isApproved: true } }),

      // Employee statistics
      prisma.user.count({ where: { role: 'EMPLOYEE' } }),
      prisma.user.count({ where: { role: 'EMPLOYEE', isActive: true } }),

      // Recent bookings
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          serviceType: true,
          status: true,
          createdAt: true
        }
      }),

      // Monthly booking trends (last 6 months)
      prisma.$queryRaw`
        SELECT 
          DATE_TRUNC('month', "createdAt") as month,
          COUNT(*)::integer as count
        FROM "Booking"
        WHERE "createdAt" >= ${new Date(now.getFullYear(), now.getMonth() - 5, 1)}
        GROUP BY DATE_TRUNC('month', "createdAt")
        ORDER BY month ASC
      `
    ]);

    // Calculate average rating
    const avgRatingResult = await prisma.review.aggregate({
      where: { isApproved: true },
      _avg: { rating: true }
    });

    const stats = {
      bookings: {
        total: totalBookings,
        pending: pendingBookings,
        confirmed: confirmedBookings,
        completed: completedBookings,
        cancelled: cancelledBookings
      },
      reviews: {
        total: totalReviews,
        pending: pendingReviews,
        approved: approvedReviews,
        averageRating: avgRatingResult._avg.rating ? Number(avgRatingResult._avg.rating.toFixed(1)) : 0
      },
      employees: {
        total: totalEmployees,
        active: activeEmployees,
        inactive: totalEmployees - activeEmployees
      },
      recentActivity: recentBookings,
      monthlyTrends: monthlyBookings
    };

    res.status(200).json({
      status: 'success',
      data: { stats }
    });
  } catch (error) {
    console.error('Dashboard overview error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
}
