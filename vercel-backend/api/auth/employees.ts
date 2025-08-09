import { VercelRequest, VercelResponse } from '@vercel/node';
import * as bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { corsMiddleware } from '../../lib/cors';
import { authenticate, authorize, AuthenticatedRequest } from '../../lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (corsMiddleware(req, res)) return;

  const authReq = req as AuthenticatedRequest;
  const isAuthenticated = await authenticate(authReq);

  if (!isAuthenticated) {
    return res.status(401).json({
      status: 'error',
      message: 'Not authenticated'
    });
  }

  if (req.method === 'GET') {
    // Get all employees
    try {
      if (!authorize(['ADMIN'])(authReq)) {
        return res.status(403).json({
          status: 'error',
          message: 'Access denied. Admin role required.'
        });
      }

      const employees = await prisma.user.findMany({
        where: { role: 'EMPLOYEE' },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          createdAt: true,
          lastLogin: true,
          // Employee specific fields
          phone: true,
          addressLine1: true,
          addressLine2: true,
          city: true,
          county: true,
          postcode: true,
          nationalInsurance: true,
          passportNumber: true,
          dbsNumber: true,
          dbsExpiryDate: true,
          dbsStatus: true,
          employmentType: true,
          startDate: true,
          hourlyRate: true,
          bankAccount: true,
          sortCode: true,
          emergencyContact: true,
          trainingRecords: true,
          performanceRating: true,
          isTerminated: true,
          terminationDate: true,
          terminationReason: true,
          terminationBy: true
        },
        orderBy: { createdAt: 'desc' }
      });

      res.status(200).json({
        status: 'success',
        data: { employees }
      });
    } catch (error) {
      console.error('Get employees error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error'
      });
    }
  } else if (req.method === 'POST') {
    // Create new employee
    try {
      if (!authorize(['ADMIN'])(authReq)) {
        return res.status(403).json({
          status: 'error',
          message: 'Access denied. Admin role required.'
        });
      }

      const employeeData = req.body;

      // Validate required fields
      if (!employeeData.email || !employeeData.password || !employeeData.name) {
        return res.status(400).json({
          status: 'error',
          message: 'Please provide email, password, and name'
        });
      }

      // Check if email already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: employeeData.email }
      });

      if (existingUser) {
        return res.status(400).json({
          status: 'error',
          message: 'Email already registered'
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(employeeData.password, 12);

      // Create employee
      const employee = await prisma.user.create({
        data: {
          ...employeeData,
          password: hashedPassword,
          role: 'EMPLOYEE',
          isActive: true,
          // createdBy: authReq.user.id // Field doesn't exist in schema
        }
      });

      // Remove password from response
      const { password, ...employeeResponse } = employee;

      res.status(201).json({
        status: 'success',
        message: 'Employee created successfully',
        data: { employee: employeeResponse }
      });
    } catch (error) {
      console.error('Create employee error:', error);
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
