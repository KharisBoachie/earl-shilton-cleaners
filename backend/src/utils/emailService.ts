import nodemailer from 'nodemailer';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      const mailOptions = {
        from: `"Earl Shilton Cleaners" <${process.env.EMAIL_USER}>`,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('✅ Email sent:', info.messageId);
    } catch (error) {
      console.error('❌ Email sending failed:', error);
      throw new Error('Failed to send email');
    }
  }

  async sendBookingConfirmation(booking: any): Promise<void> {
    const subject = 'Booking Confirmation - Earl Shilton Cleaners';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Earl Shilton Cleaners</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Professional Cleaning Services</p>
        </div>
        
        <div style="padding: 30px; background: #f8f9fa;">
          <h2 style="color: #333; margin-bottom: 20px;">Booking Confirmation</h2>
          
          <p>Dear ${booking.name},</p>
          
          <p>Thank you for choosing Earl Shilton Cleaners! We have received your booking request and will process it shortly.</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea;">
            <h3 style="margin-top: 0; color: #333;">Booking Details:</h3>
            <p><strong>Appointment Type:</strong> ${booking.appointmentType.replace('-', ' ').toUpperCase()}</p>
            <p><strong>Preferred Date:</strong> ${booking.preferredDate}</p>
            <p><strong>Preferred Time:</strong> ${booking.preferredTime}</p>
            <p><strong>Address:</strong> ${booking.address}, ${booking.postcode}</p>
            <p><strong>Phone:</strong> ${booking.phone}</p>
          </div>
          
          <p>Our team will review your requirements and contact you within 24 hours to confirm your appointment and provide a detailed quote.</p>
          
          <p>If you have any questions, please don't hesitate to contact us:</p>
          <ul>
            <li>Phone: +44 7594 470 952</li>
            <li>Email: office@earlshiltoncleaners.co.uk</li>
          </ul>
          
          <p>Best regards,<br>The Earl Shilton Cleaners Team</p>
        </div>
        
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>© 2024 Earl Shilton Cleaners. All rights reserved.</p>
        </div>
      </div>
    `;

    await this.sendEmail({
      to: booking.email,
      subject,
      html,
    });
  }

  async sendQuoteNotification(booking: any, quoteAmount: number, quoteDetails: string): Promise<void> {
    const subject = 'Your Quote - Earl Shilton Cleaners';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Earl Shilton Cleaners</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Professional Cleaning Services</p>
        </div>
        
        <div style="padding: 30px; background: #f8f9fa;">
          <h2 style="color: #333; margin-bottom: 20px;">Your Quote</h2>
          
          <p>Dear ${booking.name},</p>
          
          <p>Thank you for your interest in our services. Here is your personalized quote:</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #28a745;">
            <h3 style="margin-top: 0; color: #333;">Quote Summary:</h3>
            <p><strong>Service Type:</strong> ${booking.appointmentType.replace('-', ' ').toUpperCase()}</p>
            <p><strong>Quote Amount:</strong> £${quoteAmount}</p>
            <p><strong>Quote Details:</strong></p>
            <p style="background: #f8f9fa; padding: 15px; border-radius: 4px;">${quoteDetails}</p>
          </div>
          
          <p>To proceed with this quote, please contact us to schedule your appointment:</p>
          <ul>
            <li>Phone: +44 7594 470 952</li>
            <li>Email: office@earlshiltoncleaners.co.uk</li>
          </ul>
          
          <p>This quote is valid for 7 days from the date of issue.</p>
          
          <p>Best regards,<br>The Earl Shilton Cleaners Team</p>
        </div>
        
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>© 2024 Earl Shilton Cleaners. All rights reserved.</p>
        </div>
      </div>
    `;

    await this.sendEmail({
      to: booking.email,
      subject,
      html,
    });
  }

  async sendAdminNotification(booking: any): Promise<void> {
    const subject = 'New Booking Request - Earl Shilton Cleaners';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">New Booking Alert</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Earl Shilton Cleaners Admin</p>
        </div>
        
        <div style="padding: 30px; background: #f8f9fa;">
          <h2 style="color: #333; margin-bottom: 20px;">New Booking Request</h2>
          
          <p>A new booking request has been submitted and requires your attention.</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc3545;">
            <h3 style="margin-top: 0; color: #333;">Customer Details:</h3>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Email:</strong> ${booking.email}</p>
            <p><strong>Phone:</strong> ${booking.phone}</p>
            <p><strong>Address:</strong> ${booking.address}, ${booking.postcode}</p>
            
            <h3 style="color: #333; margin-top: 20px;">Service Details:</h3>
            <p><strong>Appointment Type:</strong> ${booking.appointmentType.replace('-', ' ').toUpperCase()}</p>
            <p><strong>Preferred Date:</strong> ${booking.preferredDate}</p>
            <p><strong>Preferred Time:</strong> ${booking.preferredTime}</p>
            ${booking.specialRequirements ? `<p><strong>Special Requirements:</strong> ${booking.specialRequirements}</p>` : ''}
          </div>
          
          <p>Please review this booking and take appropriate action.</p>
          
          <p>Admin Dashboard: <a href="http://localhost:3000/admin">View Dashboard</a></p>
        </div>
        
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>© 2024 Earl Shilton Cleaners. All rights reserved.</p>
        </div>
      </div>
    `;

    await this.sendEmail({
      to: process.env.ADMIN_EMAIL!,
      subject,
      html,
    });
  }
}

export default new EmailService();
