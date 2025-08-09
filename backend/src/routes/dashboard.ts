import express from 'express';
import { prisma } from '../services/prisma';
import { protect } from '../middleware/auth';

const router: express.Router = express.Router();

// @desc    Get dashboard overview
// @route   GET /api/dashboard/overview
// @access  Private
router.get('/overview', protect, async (req, res) => {
  try {
    const [
      bookingStats,
      reviewStats,
      employeeStats,
      recentBookingsData,
      recentReviewsData
    ] = await Promise.all([
      // Booking statistics
      prisma.$transaction([
        prisma.booking.count(),
        prisma.booking.count({ where: { status: 'PENDING' } }),
        prisma.booking.count({ where: { status: 'CONFIRMED' } }),
        prisma.booking.count({ where: { status: 'COMPLETED' } }),
        prisma.booking.count({ where: { status: 'CANCELLED' } }),
        prisma.booking.count({
          where: {
            createdAt: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
            }
          }
        })
      ]),
      // Review statistics
      prisma.$transaction([
        prisma.review.count(),
        prisma.review.count({ where: { isApproved: true } }),
        prisma.review.count({ where: { isApproved: false } }),
        prisma.review.count({ where: { isFeatured: true } }),
        prisma.review.count({
          where: {
            createdAt: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
            }
          }
        }),
        prisma.review.aggregate({
          _avg: { rating: true },
          _count: { rating: true }
        })
      ]),
      // Employee statistics
      prisma.$transaction([
        prisma.user.count({ where: { role: 'EMPLOYEE' } }),
        prisma.user.count({ where: { role: 'EMPLOYEE', isActive: true } })
      ]),
      // Recent bookings
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          assignedEmployee: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        }
      }),
      // Recent reviews
      prisma.review.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          respondedBy: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        }
      })
    ]);

    const [totalBookings, pendingBookings, confirmedBookings, completedBookings, cancelledBookings, recentBookingsCount] = bookingStats;
    const [totalReviews, approvedReviews, pendingReviews, featuredReviews, recentReviewsCount, reviewAggregate] = reviewStats;
    const [totalEmployees, activeEmployees] = employeeStats;

    return res.status(200).json({
      status: 'success',
      data: {
        bookings: {
          total: totalBookings,
          pending: pendingBookings,
          confirmed: confirmedBookings,
          completed: completedBookings,
          cancelled: cancelledBookings,
          recent: recentBookingsCount
        },
        reviews: {
          total: totalReviews,
          approved: approvedReviews,
          pending: pendingReviews,
          featured: featuredReviews,
          recent: recentReviewsCount,
          averageRating: reviewAggregate._avg.rating || 0,
          totalRatings: reviewAggregate._count.rating
        },
        employees: {
          total: totalEmployees,
          active: activeEmployees
        },
        recentBookings: recentBookingsData,
        recentReviews: recentReviewsData
      }
    });
  } catch (error) {
    console.error('Get dashboard overview error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get booking trends
// @route   GET /api/dashboard/trends/bookings
// @access  Private
router.get('/trends/bookings', protect, async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    const startDate = new Date(parseInt(year as string), 0, 1);
    const endDate = new Date(parseInt(year as string), 11, 31);

    const monthlyBookings = await prisma.$queryRaw`
      SELECT 
        EXTRACT(MONTH FROM "createdAt") as month,
        COUNT(*) as count
      FROM bookings 
      WHERE "createdAt" >= ${startDate} AND "createdAt" <= ${endDate}
      GROUP BY EXTRACT(MONTH FROM "createdAt")
      ORDER BY month
    `;

    return res.status(200).json({
      status: 'success',
      data: { monthlyBookings }
    });
  } catch (error) {
    console.error('Get booking trends error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get service analytics
// @route   GET /api/dashboard/analytics/services
// @access  Private
router.get('/analytics/services', protect, async (req, res) => {
  try {
    const serviceAnalytics = await prisma.booking.groupBy({
      by: ['appointmentType'],
      _count: {
        appointmentType: true
      }
    });

    return res.status(200).json({
      status: 'success',
      data: { serviceAnalytics }
    });
  } catch (error) {
    console.error('Get service analytics error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get employee analytics
// @route   GET /api/dashboard/analytics/employees
// @access  Private
router.get('/analytics/employees', protect, async (req, res) => {
  try {
    const employeeAnalytics = await prisma.booking.groupBy({
      by: ['assignedEmployeeId'],
      _count: {
        assignedEmployeeId: true
      },
      where: {
        assignedEmployeeId: {
          not: null
        }
      }
    });

    // Get employee details
    const employeeDetails = await Promise.all(
      employeeAnalytics.map(async (analytics) => {
        const employee = await prisma.user.findUnique({
          where: { id: analytics.assignedEmployeeId! },
          select: { id: true, name: true, email: true }
        });
        return {
          ...analytics,
          employee
        };
      })
    );

    return res.status(200).json({
      status: 'success',
      data: { employeeAnalytics: employeeDetails }
    });
  } catch (error) {
    console.error('Get employee analytics error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get recent activity
// @route   GET /api/dashboard/activity
// @access  Private
router.get('/activity', protect, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const recentBookings = await prisma.booking.findMany({
      take: parseInt(limit as string),
      orderBy: { createdAt: 'desc' },
      include: {
        assignedEmployee: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    const recentReviews = await prisma.review.findMany({
      take: parseInt(limit as string),
      orderBy: { createdAt: 'desc' },
      include: {
        respondedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    // Combine and sort by date
    const activity = [...recentBookings, ...recentReviews]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, parseInt(limit as string));

    return res.status(200).json({
      status: 'success',
      data: { activity }
    });
  } catch (error) {
    console.error('Get recent activity error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

export default router;
