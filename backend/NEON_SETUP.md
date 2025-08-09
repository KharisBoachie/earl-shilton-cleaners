# 🚀 Neon Database Setup Guide

This guide will help you connect your Earl Shilton Cleaners backend to a Neon PostgreSQL database.

## Step 1: Create a Neon Account

1. Go to [neon.tech](https://neon.tech)
2. Sign up for a free account
3. Create a new project

## Step 2: Get Your Connection String

1. In your Neon dashboard, click on your project
2. Go to the "Connection Details" tab
3. Copy the connection string that looks like:
   ```
   postgresql://username:password@host/database?sslmode=require
   ```

## Step 3: Update Environment Configuration

1. Open `backend/config.env`
2. Replace the `DATABASE_URL` with your Neon connection string:

```env
# Database Configuration (Neon PostgreSQL)
DATABASE_URL=postgresql://your-username:your-password@your-host/your-database?sslmode=require
```

## Step 4: Install Dependencies

The project is already configured with TypeORM and PostgreSQL dependencies:

```bash
cd backend
npm install
```

## Step 5: Build and Setup Database

```bash
# Build the TypeScript code
npm run build

# Setup the database and create admin user
npm run setup
```

## Step 6: Start the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Database Schema

The system will automatically create these tables:

### Users Table
- `id` (UUID, Primary Key)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Hashed)
- `name` (VARCHAR)
- `role` (ENUM: 'admin', 'employee')
- `isActive` (BOOLEAN)
- `lastLogin` (TIMESTAMP)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Bookings Table
- `id` (UUID, Primary Key)
- `appointmentType` (ENUM: 'phone-consultation', 'staff-visit', 'office-visit')
- `serviceType` (VARCHAR)
- `preferredDate` (VARCHAR)
- `preferredTime` (VARCHAR)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `phone` (VARCHAR)
- `address` (TEXT)
- `postcode` (VARCHAR)
- `propertyType` (VARCHAR)
- `propertySize` (VARCHAR)
- `bedrooms` (INTEGER)
- `bathrooms` (INTEGER)
- `urgency` (VARCHAR)
- `specialRequirements` (TEXT)
- `additionalNotes` (TEXT)
- `status` (ENUM: 'pending', 'confirmed', 'completed', 'cancelled')
- `assignedEmployeeId` (UUID, Foreign Key)
- `quoteAmount` (DECIMAL)
- `quoteDetails` (TEXT)
- `scheduledDate` (TIMESTAMP)
- `completedDate` (TIMESTAMP)
- `customerFeedback` (TEXT)
- `rating` (INTEGER)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Reviews Table
- `id` (UUID, Primary Key)
- `customerName` (VARCHAR)
- `customerEmail` (VARCHAR)
- `rating` (INTEGER)
- `title` (VARCHAR)
- `comment` (TEXT)
- `serviceType` (VARCHAR)
- `bookingId` (VARCHAR)
- `isApproved` (BOOLEAN)
- `isFeatured` (BOOLEAN)
- `adminResponse` (TEXT)
- `respondedById` (UUID, Foreign Key)
- `respondedAt` (TIMESTAMP)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

## Default Admin Credentials

After running the setup script, you can log in with:

- **Email**: `office@earlshiltoncleaners.co.uk`
- **Password**: `Way#maker23`

## Environment Variables

Make sure your `backend/config.env` file contains:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database Configuration (Neon PostgreSQL)
DATABASE_URL=postgresql://your-username:your-password@your-host/your-database?sslmode=require

# JWT Configuration
JWT_SECRET=earl_shilton_cleaners_super_secret_jwt_key_2024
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

## Troubleshooting

### Connection Issues
- Make sure your Neon database is active
- Check that the connection string is correct
- Ensure SSL mode is set to `require`

### Migration Issues
- The system uses TypeORM's `synchronize` option in development
- For production, use migrations instead

### Admin User Creation
- Run `npm run setup` to create the initial admin user
- Check the console output for any errors

## Production Considerations

1. **Disable synchronize** in production
2. **Use migrations** for database changes
3. **Set up proper SSL certificates**
4. **Configure connection pooling**
5. **Set up database backups**

## Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify your Neon connection string
3. Ensure all environment variables are set correctly
4. Check that TypeORM entities are properly configured
