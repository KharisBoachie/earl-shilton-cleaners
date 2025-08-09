import express from 'express';
import { prisma } from '../services/prisma';
import { protect, authorize } from '../middleware/auth';

const router: express.Router = express.Router();

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Private
router.get('/', protect, async (req: any, res) => {
  try {
    const { approved, page = 1, limit = 10 } = req.query;
    
    const where: any = {};
    if (approved === 'true') where.isApproved = true;
    if (approved === 'false') where.isApproved = false;

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        include: {
          respondedBy: {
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
      prisma.review.count({ where })
    ]);

    return res.status(200).json({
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
  } catch (error) {
    console.error('Get reviews error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get single review
// @route   GET /api/reviews/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id },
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

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: { review }
    });
  } catch (error) {
    console.error('Get review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Approve/reject review
// @route   PUT /api/reviews/:id/approve
// @access  Private
router.put('/:id/approve', protect, authorize('admin'), async (req, res) => {
  try {
    const { isApproved } = req.body;

    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: { isApproved }
    });

    return res.status(200).json({
      status: 'success',
      message: `Review ${isApproved ? 'approved' : 'rejected'}`,
      data: { review }
    });
  } catch (error) {
    console.error('Approve review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Toggle featured review
// @route   PUT /api/reviews/:id/feature
// @access  Private
router.put('/:id/feature', protect, authorize('admin'), async (req, res) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id }
    });

    if (!review) {
      return res.status(404).json({
        status: 'error',
        message: 'Review not found',
      });
    }

    const updatedReview = await prisma.review.update({
      where: { id: req.params.id },
      data: { isFeatured: !review.isFeatured }
    });

    return res.status(200).json({
      status: 'success',
      message: `Review ${updatedReview.isFeatured ? 'featured' : 'unfeatured'}`,
      data: { review: updatedReview }
    });
  } catch (error) {
    console.error('Toggle featured review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Respond to review
// @route   PUT /api/reviews/:id/respond
// @access  Private
router.put('/:id/respond', protect, async (req, res) => {
  try {
    const { adminResponse } = req.body;

    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: {
        adminResponse,
        respondedById: (req as any).user.id,
        respondedAt: new Date()
      }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Response added to review',
      data: { review }
    });
  } catch (error) {
    console.error('Respond to review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await prisma.review.delete({
      where: { id: req.params.id }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Review deleted successfully',
    });
  } catch (error) {
    console.error('Delete review error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get review statistics
// @route   GET /api/reviews/stats/overview
// @access  Private
router.get('/stats/overview', protect, async (req, res) => {
  try {
    const [
      total,
      approved,
      pending,
      featured,
      recent,
      averageRating
    ] = await Promise.all([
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
    ]);

    return res.status(200).json({
      status: 'success',
      data: {
        total,
        approved,
        pending,
        featured,
        recent,
        averageRating: averageRating._avg.rating || 0,
        totalRatings: averageRating._count.rating
      }
    });
  } catch (error) {
    console.error('Get review stats error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

export default router;
