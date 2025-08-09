import { prisma } from '../services/prisma';

const addSampleData = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    // Add sample bookings
    const sampleBookings = [
      {
        appointmentType: 'STAFF_VISIT' as const,
        serviceType: 'Regular Cleaning',
        preferredDate: '2024-01-15',
        preferredTime: '09:00',
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '07700 900123',
        address: '123 Main Street, Leicester',
        postcode: 'LE1 1AA',
        propertyType: 'House',
        propertySize: '3 Bedroom',
        bedrooms: 3,
        bathrooms: 2,
        urgency: 'Standard',
        status: 'PENDING' as const
      },
      {
        appointmentType: 'OFFICE_VISIT' as const,
        serviceType: 'Office Cleaning',
        preferredDate: '2024-01-16',
        preferredTime: '18:00',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@company.com',
        phone: '07700 900456',
        address: '456 Business Park, Leicester',
        postcode: 'LE2 2BB',
        propertyType: 'Office',
        propertySize: 'Large',
        urgency: 'High',
        status: 'CONFIRMED' as const
      },
      {
        appointmentType: 'PHONE_CONSULTATION' as const,
        serviceType: 'Deep Cleaning',
        preferredDate: '2024-01-17',
        preferredTime: '14:00',
        name: 'Mike Wilson',
        email: 'mike.wilson@email.com',
        phone: '07700 900789',
        address: '789 High Street, Leicester',
        postcode: 'LE3 3CC',
        propertyType: 'Apartment',
        propertySize: '2 Bedroom',
        bedrooms: 2,
        bathrooms: 1,
        urgency: 'Standard',
        status: 'COMPLETED' as const
      }
    ];

    for (const booking of sampleBookings) {
      await prisma.booking.create({ data: booking });
    }
    console.log('✅ Sample bookings added');

    // Add sample reviews
    const sampleReviews = [
      {
        customerName: 'Emma Davis',
        customerEmail: 'emma.davis@email.com',
        rating: 5,
        title: 'Excellent Service',
        comment: 'The cleaning service was outstanding. Very professional and thorough.',
        serviceType: 'Regular Cleaning',
        isApproved: true,
        isFeatured: true
      },
      {
        customerName: 'David Brown',
        customerEmail: 'david.brown@email.com',
        rating: 4,
        title: 'Great Job',
        comment: 'Very satisfied with the cleaning. Would recommend to others.',
        serviceType: 'Deep Cleaning',
        isApproved: true,
        isFeatured: false
      },
      {
        customerName: 'Lisa Green',
        customerEmail: 'lisa.green@email.com',
        rating: 5,
        title: 'Amazing Results',
        comment: 'The team did an incredible job. My house looks brand new!',
        serviceType: 'Regular Cleaning',
        isApproved: false,
        isFeatured: false
      }
    ];

    for (const review of sampleReviews) {
      await prisma.review.create({ data: review });
    }
    console.log('✅ Sample reviews added');

    // Add sample employee
    const sampleEmployee = await prisma.user.create({
      data: {
        name: 'Jane Employee',
        email: 'jane.employee@earlshiltoncleaners.co.uk',
        password: '$2a$12$vU7MfBAJr4GbuaoQFVEuYObzmW2q/B67xJU/yae7yVcxsHKJVIUMy', // password123
        role: 'EMPLOYEE',
        isActive: true
      }
    });
    console.log('✅ Sample employee added');

    console.log('🎉 All sample data added successfully!');

  } catch (error) {
    console.error('❌ Error adding sample data:', error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

addSampleData();
