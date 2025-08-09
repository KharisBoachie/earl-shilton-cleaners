import nodemailer from 'nodemailer';

// Create reusable transporter object using Gmail SMTP
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendBookingConfirmation = async (
  email: string,
  name: string,
  bookingDetails: any
) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Earl Shilton Cleaners" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Booking Confirmation - Earl Shilton Cleaners',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Booking Confirmation</h2>
        <p>Dear ${name},</p>
        <p>Thank you for choosing Earl Shilton Cleaners! Your booking has been received and is being processed.</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Booking Details:</h3>
          <p><strong>Service:</strong> ${bookingDetails.serviceType}</p>
          <p><strong>Property Type:</strong> ${bookingDetails.propertyType}</p>
          <p><strong>Date:</strong> ${new Date(bookingDetails.preferredDate).toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${bookingDetails.preferredTime}</p>
          <p><strong>Urgency:</strong> ${bookingDetails.urgencyLevel}</p>
        </div>
        
        <p>We will contact you shortly to confirm the details and provide a quote.</p>
        <p>If you have any questions, please don't hesitate to contact us.</p>
        
        <p>Best regards,<br>Earl Shilton Cleaners Team</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export const sendAdminNotification = async (bookingDetails: any) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Earl Shilton Cleaners System" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: 'New Booking Request - Earl Shilton Cleaners',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">New Booking Request</h2>
        <p>A new booking request has been received.</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Customer Details:</h3>
          <p><strong>Name:</strong> ${bookingDetails.customerName}</p>
          <p><strong>Email:</strong> ${bookingDetails.customerEmail}</p>
          <p><strong>Phone:</strong> ${bookingDetails.customerPhone}</p>
          
          <h3>Booking Details:</h3>
          <p><strong>Service:</strong> ${bookingDetails.serviceType}</p>
          <p><strong>Property Type:</strong> ${bookingDetails.propertyType}</p>
          <p><strong>Date:</strong> ${new Date(bookingDetails.preferredDate).toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${bookingDetails.preferredTime}</p>
          <p><strong>Urgency:</strong> ${bookingDetails.urgencyLevel}</p>
          
          ${bookingDetails.specialRequirements ? `<p><strong>Special Requirements:</strong> ${bookingDetails.specialRequirements}</p>` : ''}
        </div>
        
        <p>Please log in to the admin dashboard to manage this booking.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
