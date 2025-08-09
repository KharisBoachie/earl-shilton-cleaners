import express from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../services/prisma';
import { protect, authorize } from '../middleware/auth';
import * as bcrypt from 'bcryptjs';

const router: express.Router = express.Router();

// Generate JWT Token
const generateToken = (id: string): string => {
  const secret = process.env.JWT_SECRET || 'fallback_secret';
  return jwt.sign({ id }, secret, { expiresIn: '7d' });
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password',
      });
    }

    // Check for user
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        status: 'error',
        message: 'Account is deactivated',
      });
    }

    // Check if password matches
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() }
    });

    // Create token
    const token = generateToken(user.id);

    return res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          lastLogin: user.lastLogin,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
router.get('/me', protect, async (req: any, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
router.put('/change-password', protect, async (req: any, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide current and new password',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        status: 'error',
        message: 'New password must be at least 8 characters long',
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({
        status: 'error',
        message: 'Current password is incorrect',
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    await prisma.user.update({
      where: { id: req.user.id },
      data: { password: hashedPassword }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Password updated successfully',
    });
  } catch (error) {
    console.error('Change password error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Create admin user (initial setup)
// @route   POST /api/auth/setup-admin
// @access  Public (only for initial setup)
router.post('/setup-admin', async (req, res) => {
  try {
    // Check if admin already exists
    const existingAdmin = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });

    if (existingAdmin) {
      return res.status(400).json({
        status: 'error',
        message: 'Admin user already exists',
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Way#maker23', salt);

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        name: 'Admin',
        email: process.env.ADMIN_EMAIL || 'office@earlshiltoncleaners.co.uk',
        password: hashedPassword,
        role: 'ADMIN',
        isActive: true,
      }
    });

    const token = generateToken(adminUser.id);

    return res.status(201).json({
      status: 'success',
      message: 'Admin user created successfully',
      data: {
        user: {
          id: adminUser.id,
          name: adminUser.name,
          email: adminUser.email,
          role: adminUser.role,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Setup admin error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Create employee user
// @route   POST /api/auth/employees
// @access  Private (Admin only)
router.post('/employees', protect, authorize('ADMIN'), async (req, res) => {
  try {
    const { 
      name, 
      email, 
      password, 
      role, 
      phone, 
      // UK Address Fields
      addressLine1,
      addressLine2,
      city,
      county,
      postcode,
      emergencyContact, 
      startDate, 
      hourlyRate, 
      specializations,
      // UK Standard Employee Fields
      profilePicture,
      dateOfBirth,
      nationalInsurance,
      passportNumber,
      drivingLicense,
      bankAccount,
      sortCode,
      taxCode,
      pensionScheme,
      // DBS Information
      dbsNumber,
      dbsIssueDate,
      dbsExpiryDate,
      dbsLevel,
      dbsStatus,
      // Employment Details
      employmentType,
      contractStartDate,
      contractEndDate,
      probationEndDate,
      noticePeriod,
      // Training & Certifications
      trainingRecords,
      certifications,
      nextTrainingDate,
      // Performance & Reviews
      performanceRating,
      lastReviewDate,
      nextReviewDate
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide name, email, and password',
      });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'User with this email already exists',
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create employee user
    const employee = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || 'EMPLOYEE',
        isActive: true,
        phone,
        // UK Address Fields
        addressLine1,
        addressLine2,
        city,
        county,
        postcode,
        emergencyContact,
        startDate: startDate ? new Date(startDate) : null,
        hourlyRate: hourlyRate ? parseFloat(hourlyRate) : null,
        specializations: specializations || [],
        // UK Standard Employee Fields
        profilePicture,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        nationalInsurance,
        passportNumber,
        drivingLicense,
        bankAccount,
        sortCode,
        taxCode,
        pensionScheme,
        // DBS Information
        dbsNumber,
        dbsIssueDate: dbsIssueDate ? new Date(dbsIssueDate) : null,
        dbsExpiryDate: dbsExpiryDate ? new Date(dbsExpiryDate) : null,
        dbsLevel,
        dbsStatus: dbsStatus || 'Pending',
        // Employment Details
        employmentType,
        contractStartDate: contractStartDate ? new Date(contractStartDate) : null,
        contractEndDate: contractEndDate ? new Date(contractEndDate) : null,
        probationEndDate: probationEndDate ? new Date(probationEndDate) : null,
        noticePeriod,
        // Training & Certifications
        trainingRecords: trainingRecords || [],
        certifications: certifications || [],
        nextTrainingDate: nextTrainingDate ? new Date(nextTrainingDate) : null,
        // Performance & Reviews
        performanceRating: performanceRating ? parseFloat(performanceRating) : null,
        lastReviewDate: lastReviewDate ? new Date(lastReviewDate) : null,
        nextReviewDate: nextReviewDate ? new Date(nextReviewDate) : null
      }
    });

    return res.status(201).json({
      status: 'success',
      message: 'Employee created successfully',
      data: {
        user: {
          id: employee.id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
          isActive: employee.isActive,
          phone: employee.phone,
          // UK Address Fields
          addressLine1: employee.addressLine1,
          addressLine2: employee.addressLine2,
          city: employee.city,
          county: employee.county,
          postcode: employee.postcode,
          emergencyContact: employee.emergencyContact,
          startDate: employee.startDate,
          hourlyRate: employee.hourlyRate,
          specializations: employee.specializations,
          // UK Standard Employee Fields
          profilePicture: employee.profilePicture,
          dateOfBirth: employee.dateOfBirth,
          nationalInsurance: employee.nationalInsurance,
          passportNumber: employee.passportNumber,
          drivingLicense: employee.drivingLicense,
          bankAccount: employee.bankAccount,
          sortCode: employee.sortCode,
          taxCode: employee.taxCode,
          pensionScheme: employee.pensionScheme,
          // DBS Information
          dbsNumber: employee.dbsNumber,
          dbsIssueDate: employee.dbsIssueDate,
          dbsExpiryDate: employee.dbsExpiryDate,
          dbsLevel: employee.dbsLevel,
          dbsStatus: employee.dbsStatus,
          // Employment Details
          employmentType: employee.employmentType,
          contractStartDate: employee.contractStartDate,
          contractEndDate: employee.contractEndDate,
          probationEndDate: employee.probationEndDate,
          noticePeriod: employee.noticePeriod,
          // Training & Certifications
          trainingRecords: employee.trainingRecords,
          certifications: employee.certifications,
          nextTrainingDate: employee.nextTrainingDate,
          // Performance & Reviews
          performanceRating: employee.performanceRating,
          lastReviewDate: employee.lastReviewDate,
          nextReviewDate: employee.nextReviewDate,
          createdAt: employee.createdAt,
        },
      },
    });
  } catch (error) {
    console.error('Create employee error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Get all employees
// @route   GET /api/auth/employees
// @access  Private (Admin only)
router.get('/employees', protect, authorize('ADMIN'), async (req, res) => {
  try {
    const employees = await prisma.user.findMany({
      where: { role: 'EMPLOYEE' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        lastLogin: true,
        phone: true,
        // UK Address Fields
        addressLine1: true,
        addressLine2: true,
        city: true,
        county: true,
        postcode: true,
        emergencyContact: true,
        startDate: true,
        hourlyRate: true,
        specializations: true,
        // UK Standard Employee Fields
        profilePicture: true,
        dateOfBirth: true,
        nationalInsurance: true,
        passportNumber: true,
        drivingLicense: true,
        bankAccount: true,
        sortCode: true,
        taxCode: true,
        pensionScheme: true,
        // DBS Information
        dbsNumber: true,
        dbsIssueDate: true,
        dbsExpiryDate: true,
        dbsLevel: true,
        dbsStatus: true,
        // Employment Details
        employmentType: true,
        contractStartDate: true,
        contractEndDate: true,
        probationEndDate: true,
        noticePeriod: true,
        // Training & Certifications
        trainingRecords: true,
        certifications: true,
        nextTrainingDate: true,
        // Performance & Reviews
        performanceRating: true,
        lastReviewDate: true,
        nextReviewDate: true,
        createdAt: true,
      }
    });

    return res.status(200).json({
      status: 'success',
      data: {
        employees,
      },
    });
  } catch (error) {
    console.error('Get employees error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

// @desc    Update employee
// @route   PUT /api/auth/employees/:id
// @access  Private (Admin only)
router.put('/employees/:id', protect, authorize('ADMIN'), async (req, res) => {
  try {
    const { 
      name, 
      email, 
      role, 
      isActive, 
      phone, 
      // UK Address Fields
      addressLine1,
      addressLine2,
      city,
      county,
      postcode,
      emergencyContact, 
      startDate, 
      hourlyRate, 
      specializations,
      // UK Standard Employee Fields
      profilePicture,
      dateOfBirth,
      nationalInsurance,
      passportNumber,
      drivingLicense,
      bankAccount,
      sortCode,
      taxCode,
      pensionScheme,
      // DBS Information
      dbsNumber,
      dbsIssueDate,
      dbsExpiryDate,
      dbsLevel,
      dbsStatus,
      // Employment Details
      employmentType,
      contractStartDate,
      contractEndDate,
      probationEndDate,
      noticePeriod,
      // Training & Certifications
      trainingRecords,
      certifications,
      nextTrainingDate,
      // Performance & Reviews
      performanceRating,
      lastReviewDate,
      nextReviewDate
    } = req.body;

    const employee = await prisma.user.findUnique({
      where: { id: req.params.id }
    });
    
    if (!employee) {
      return res.status(404).json({
        status: 'error',
        message: 'Employee not found',
      });
    }

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (role !== undefined) updateData.role = role;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (phone !== undefined) updateData.phone = phone;
    // UK Address Fields
    if (addressLine1 !== undefined) updateData.addressLine1 = addressLine1;
    if (addressLine2 !== undefined) updateData.addressLine2 = addressLine2;
    if (city !== undefined) updateData.city = city;
    if (county !== undefined) updateData.county = county;
    if (postcode !== undefined) updateData.postcode = postcode;
    if (emergencyContact !== undefined) updateData.emergencyContact = emergencyContact;
    if (startDate !== undefined) updateData.startDate = startDate ? new Date(startDate) : null;
    if (hourlyRate !== undefined) updateData.hourlyRate = hourlyRate ? parseFloat(hourlyRate) : null;
    if (specializations !== undefined) updateData.specializations = specializations;
    
    // UK Standard Employee Fields
    if (profilePicture !== undefined) updateData.profilePicture = profilePicture;
    if (dateOfBirth !== undefined) updateData.dateOfBirth = dateOfBirth ? new Date(dateOfBirth) : null;
    if (nationalInsurance !== undefined) updateData.nationalInsurance = nationalInsurance;
    if (passportNumber !== undefined) updateData.passportNumber = passportNumber;
    if (drivingLicense !== undefined) updateData.drivingLicense = drivingLicense;
    if (bankAccount !== undefined) updateData.bankAccount = bankAccount;
    if (sortCode !== undefined) updateData.sortCode = sortCode;
    if (taxCode !== undefined) updateData.taxCode = taxCode;
    if (pensionScheme !== undefined) updateData.pensionScheme = pensionScheme;
    
    // DBS Information
    if (dbsNumber !== undefined) updateData.dbsNumber = dbsNumber;
    if (dbsIssueDate !== undefined) updateData.dbsIssueDate = dbsIssueDate ? new Date(dbsIssueDate) : null;
    if (dbsExpiryDate !== undefined) updateData.dbsExpiryDate = dbsExpiryDate ? new Date(dbsExpiryDate) : null;
    if (dbsLevel !== undefined) updateData.dbsLevel = dbsLevel;
    if (dbsStatus !== undefined) updateData.dbsStatus = dbsStatus;
    
    // Employment Details
    if (employmentType !== undefined) updateData.employmentType = employmentType;
    if (contractStartDate !== undefined) updateData.contractStartDate = contractStartDate ? new Date(contractStartDate) : null;
    if (contractEndDate !== undefined) updateData.contractEndDate = contractEndDate ? new Date(contractEndDate) : null;
    if (probationEndDate !== undefined) updateData.probationEndDate = probationEndDate ? new Date(probationEndDate) : null;
    if (noticePeriod !== undefined) updateData.noticePeriod = noticePeriod;
    
    // Training & Certifications
    if (trainingRecords !== undefined) updateData.trainingRecords = trainingRecords;
    if (certifications !== undefined) updateData.certifications = certifications;
    if (nextTrainingDate !== undefined) updateData.nextTrainingDate = nextTrainingDate ? new Date(nextTrainingDate) : null;
    
    // Performance & Reviews
    if (performanceRating !== undefined) updateData.performanceRating = performanceRating ? parseFloat(performanceRating) : null;
    if (lastReviewDate !== undefined) updateData.lastReviewDate = lastReviewDate ? new Date(lastReviewDate) : null;
    if (nextReviewDate !== undefined) updateData.nextReviewDate = nextReviewDate ? new Date(nextReviewDate) : null;

    const updatedEmployee = await prisma.user.update({
      where: { id: req.params.id },
      data: updateData
    });

    return res.status(200).json({
      status: 'success',
      message: 'Employee updated successfully',
      data: {
        employee: {
          id: updatedEmployee.id,
          name: updatedEmployee.name,
          email: updatedEmployee.email,
          role: updatedEmployee.role,
          isActive: updatedEmployee.isActive,
          phone: updatedEmployee.phone,
          // UK Address Fields
          addressLine1: updatedEmployee.addressLine1,
          addressLine2: updatedEmployee.addressLine2,
          city: updatedEmployee.city,
          county: updatedEmployee.county,
          postcode: updatedEmployee.postcode,
          emergencyContact: updatedEmployee.emergencyContact,
          startDate: updatedEmployee.startDate,
          hourlyRate: updatedEmployee.hourlyRate,
          specializations: updatedEmployee.specializations,
          // UK Standard Employee Fields
          profilePicture: updatedEmployee.profilePicture,
          dateOfBirth: updatedEmployee.dateOfBirth,
          nationalInsurance: updatedEmployee.nationalInsurance,
          passportNumber: updatedEmployee.passportNumber,
          drivingLicense: updatedEmployee.drivingLicense,
          bankAccount: updatedEmployee.bankAccount,
          sortCode: updatedEmployee.sortCode,
          taxCode: updatedEmployee.taxCode,
          pensionScheme: updatedEmployee.pensionScheme,
          // DBS Information
          dbsNumber: updatedEmployee.dbsNumber,
          dbsIssueDate: updatedEmployee.dbsIssueDate,
          dbsExpiryDate: updatedEmployee.dbsExpiryDate,
          dbsLevel: updatedEmployee.dbsLevel,
          dbsStatus: updatedEmployee.dbsStatus,
          // Employment Details
          employmentType: updatedEmployee.employmentType,
          contractStartDate: updatedEmployee.contractStartDate,
          contractEndDate: updatedEmployee.contractEndDate,
          probationEndDate: updatedEmployee.probationEndDate,
          noticePeriod: updatedEmployee.noticePeriod,
          // Training & Certifications
          trainingRecords: updatedEmployee.trainingRecords,
          certifications: updatedEmployee.certifications,
          nextTrainingDate: updatedEmployee.nextTrainingDate,
          // Performance & Reviews
          performanceRating: updatedEmployee.performanceRating,
          lastReviewDate: updatedEmployee.lastReviewDate,
          nextReviewDate: updatedEmployee.nextReviewDate,
          createdAt: updatedEmployee.createdAt,
        },
      },
    });
  } catch (error) {
    console.error('Update employee error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Server error',
    });
  }
});

export default router;
