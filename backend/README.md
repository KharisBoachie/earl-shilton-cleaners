# Earl Shilton Cleaners Backend API

A professional, secure, and scalable backend system for Earl Shilton Cleaners, providing comprehensive booking management, review system, and admin dashboard functionality.

## 🚀 Features

### 🔐 Authentication & Authorization
- **JWT-based authentication** with secure token management
- **Role-based access control** (Admin & Employee roles)
- **Password hashing** with bcrypt
- **Session management** with automatic token expiration

### 📅 Booking Management
- **Multi-step booking process** (Phone Consultation, Staff Visit, Office Visit)
- **Quote generation** and management
- **Booking status tracking** (Pending, Confirmed, Completed, Cancelled)
- **Employee assignment** to bookings
- **Customer feedback** collection
- **Email notifications** for bookings and quotes

### ⭐ Review System
- **Customer review submission** and management
- **Review approval workflow** (Admin approval required)
- **Featured reviews** functionality
- **Admin responses** to customer reviews
- **Rating analytics** and statistics

### 👥 Employee Management
- **Employee account creation** and management
- **Performance tracking** and analytics
- **Active/inactive status** management
- **Booking assignment** tracking

### 📊 Dashboard & Analytics
- **Real-time statistics** and overview
- **Monthly booking trends** and revenue tracking
- **Service type analytics** and distribution
- **Employee performance** metrics
- **Review analytics** and rating distribution

### 📧 Email System
- **Automated booking confirmations**
- **Quote notifications** with detailed pricing
- **Admin alerts** for new bookings
- **Professional email templates** with branding

## 🛠️ Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, helmet, express-rate-limit
- **Email**: Nodemailer
- **Validation**: Built-in Mongoose validation
- **Logging**: Morgan HTTP request logger

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone and Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `config.env` file in the root directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/earl_shilton_cleaners

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=office@earlshiltoncleaners.co.uk
EMAIL_PASS=your_app_password_here

# Admin Credentials
ADMIN_EMAIL=office@earlshiltoncleaners.co.uk
ADMIN_PASSWORD=Way#maker23

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Database Setup
Ensure MongoDB is running and accessible at the configured URI.

### 4. Build and Start
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/setup-admin` - Initial admin setup
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/employees` - Create employee (Admin only)
- `GET /api/auth/employees` - Get all employees (Admin only)
- `PUT /api/auth/employees/:id` - Update employee status (Admin only)

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get all bookings (with filters)
- `GET /api/bookings/:id` - Get single booking
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/assign` - Assign booking to employee (Admin only)
- `PUT /api/bookings/:id/quote` - Add quote to booking (Admin only)
- `PUT /api/bookings/:id/feedback` - Add customer feedback
- `GET /api/bookings/stats/overview` - Get booking statistics

### Reviews
- `POST /api/reviews` - Create new review
- `GET /api/reviews` - Get all reviews (with filters)
- `GET /api/reviews/:id` - Get single review
- `PUT /api/reviews/:id/approve` - Approve/reject review (Admin only)
- `PUT /api/reviews/:id/feature` - Toggle featured status (Admin only)
- `PUT /api/reviews/:id/respond` - Add admin response (Admin only)
- `DELETE /api/reviews/:id` - Delete review (Admin only)
- `GET /api/reviews/stats/overview` - Get review statistics

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview
- `GET /api/dashboard/trends/bookings` - Get booking trends
- `GET /api/dashboard/analytics/services` - Get service analytics
- `GET /api/dashboard/analytics/employees` - Get employee performance
- `GET /api/dashboard/activity` - Get recent activity

### Admin
- `GET /api/admin/dashboard` - Admin dashboard overview
- `GET /api/admin/settings` - Get system settings
- `PUT /api/admin/settings` - Update system settings

## 🔐 Security Features

- **Rate limiting** to prevent abuse
- **CORS protection** with configurable origins
- **Helmet.js** for security headers
- **Input validation** and sanitization
- **JWT token expiration** and refresh
- **Password hashing** with bcrypt
- **Role-based access control**

## 📧 Email Templates

The system includes professional email templates for:
- **Booking Confirmations** - Sent to customers upon booking
- **Quote Notifications** - Sent when quotes are generated
- **Admin Alerts** - Notifications for new bookings

## 🗄️ Database Schema

### Users Collection
- Admin and employee accounts
- Role-based permissions
- Password hashing
- Last login tracking

### Bookings Collection
- Multi-step booking data
- Status tracking
- Employee assignment
- Quote management
- Customer feedback

### Reviews Collection
- Customer testimonials
- Approval workflow
- Admin responses
- Rating system

## 🚀 Deployment

### Production Considerations
1. **Environment Variables**: Use production-grade secrets
2. **Database**: Use MongoDB Atlas or production MongoDB instance
3. **Email**: Configure production email service
4. **SSL/TLS**: Enable HTTPS in production
5. **Monitoring**: Implement logging and monitoring
6. **Backup**: Regular database backups

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## 📝 API Documentation

### Request/Response Format
All API responses follow a consistent format:
```json
{
  "status": "success|error",
  "message": "Human readable message",
  "data": {
    // Response data
  }
}
```

### Error Handling
- **400**: Bad Request (validation errors)
- **401**: Unauthorized (authentication required)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found (resource not found)
- **500**: Internal Server Error

## 🔧 Development

### Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (when implemented)

### Code Structure
```
src/
├── config/          # Configuration files
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── utils/           # Utility functions
└── server.ts        # Main server file
```

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add proper error handling
3. Include input validation
4. Write comprehensive tests
5. Update documentation

## 📄 License

This project is proprietary to Earl Shilton Cleaners.

## 🆘 Support

For technical support or questions, contact the development team.

---

**Earl Shilton Cleaners Backend API** - Professional cleaning service management system.
