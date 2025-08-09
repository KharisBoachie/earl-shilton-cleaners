import express from 'express';
import { protect, authorize } from '../middleware/auth';

const router: express.Router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// @desc    Get admin dashboard overview
// @route   GET /api/admin/dashboard
// @access  Private (Admin only)
router.get('/dashboard', async (req, res) => {
  try {
    // This will be implemented with actual data aggregation
    res.status(200).json({
      status: 'success',
      data: {
        message: 'Admin dashboard overview',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get system settings
// @route   GET /api/admin/settings
// @access  Private (Admin only)
router.get('/settings', async (req, res) => {
  try {
    const settings = {
      company: {
        name: 'Earl Shilton Cleaners',
        email: process.env.ADMIN_EMAIL,
        phone: '+44 7594 470 952',
        address: 'Earl Shilton, Leicestershire, UK',
      },
      email: {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        user: process.env.EMAIL_USER,
      },
      system: {
        environment: process.env.NODE_ENV,
        version: '1.0.0',
      },
    };

    res.status(200).json({
      status: 'success',
      data: {
        settings,
      },
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Update system settings
// @route   PUT /api/admin/settings
// @access  Private (Admin only)
router.put('/settings', async (req, res) => {
  try {
    // This would update system settings
    // For now, just return success
    res.status(200).json({
      status: 'success',
      message: 'Settings updated successfully',
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

export default router;
