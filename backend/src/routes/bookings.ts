import express from 'express';
import { prisma } from '../services/prisma';
import { protect, authorize } from '../middleware/auth';

const router: express.Router = express.Router();

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, async (req: any, res) => {
  try {
    const { status, type, page = 1, limit = 10 } = req.query;
    
    const where: any = {};
    if (status && status !== 'all') where.status = status.toUpperCase();
    if (type && type !== 'all') where.appointmentType = type.toUpperCase();

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    
    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          assignedEmployee: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        },
        skip,
        take: parseInt(limit as string),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.booking.count({ where })
    ]);

    return res.status(200).json({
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
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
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

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: { booking }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status, scheduledDate, completedDate, rejectionReason } = req.body;

    const updateData: any = {
      status: status.toUpperCase(),
      ...(scheduledDate && { scheduledDate: new Date(scheduledDate) }),
      ...(completedDate && { completedDate: new Date(completedDate) }),
      ...(rejectionReason && { rejectionReason })
    };

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: updateData
    });

    return res.status(200).json({
      status: 'success',
      message: 'Booking status updated',
      data: { booking }
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Approve booking
// @route   PUT /api/bookings/:id/approve
// @access  Private
router.put('/:id/approve', protect, async (req, res) => {
  try {
    const { scheduledDate, quoteAmount, quoteDetails } = req.body;

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: {
        status: 'CONFIRMED',
        ...(scheduledDate && { scheduledDate: new Date(scheduledDate) }),
        ...(quoteAmount && { quoteAmount: parseFloat(quoteAmount) }),
        ...(quoteDetails && { quoteDetails })
      }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Booking approved successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Approve booking error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Reject booking
// @route   PUT /api/bookings/:id/reject
// @access  Private
router.put('/:id/reject', protect, async (req, res) => {
  try {
    const { rejectionReason } = req.body;

    if (!rejectionReason) {
      return res.status(400).json({
        status: 'error',
        message: 'Rejection reason is required',
      });
    }

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: {
        status: 'CANCELLED',
        rejectionReason
      }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Booking rejected successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Reject booking error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Assign employee to booking
// @route   PUT /api/bookings/:id/assign
// @access  Private
router.put('/:id/assign', protect, async (req, res) => {
  try {
    const { employeeId } = req.body;

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: { assignedEmployeeId: employeeId }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Employee assigned to booking',
      data: { booking }
    });
  } catch (error) {
    console.error('Assign employee error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Add quote to booking
// @route   PUT /api/bookings/:id/quote
// @access  Private
router.put('/:id/quote', protect, async (req, res) => {
  try {
    const { quoteAmount, quoteDetails } = req.body;

    const booking = await prisma.booking.update({
      where: { id: req.params.id },
      data: {
        quoteAmount: parseFloat(quoteAmount),
        quoteDetails
      }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Quote added to booking',
      data: { booking }
    });
  } catch (error) {
    console.error('Add quote error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get booking statistics
// @route   GET /api/bookings/stats/overview
// @access  Private
router.get('/stats/overview', protect, async (req, res) => {
  try {
    const [
      total,
      pending,
      confirmed,
      completed,
      cancelled,
      recent
    ] = await Promise.all([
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
    ]);

    return res.status(200).json({
      status: 'success',
      data: {
        total,
        pending,
        confirmed,
        completed,
        cancelled,
        recent
      }
    });
  } catch (error) {
    console.error('Get booking stats error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

export default router;
