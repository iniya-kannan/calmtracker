# CalmConnect - Local Deployment Guide

## 🚀 Quick Start: Local Development Setup

This guide will help you build and deploy the CalmConnect mental wellness platform locally on your machine.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### **Required Software**
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)
- **PostgreSQL** (for local database) - [Download here](https://www.postgresql.org/)

### **Optional but Recommended**
- **Docker** - [Download here](https://www.docker.com/) (for containerized deployment)
- **VS Code** - [Download here](https://code.visualstudio.com/) (recommended IDE)

## 🔧 Step 1: Clone and Setup Project

```bash
# Clone the repository
git clone <your-repository-url>
cd CalmConnect

# Install dependencies
npm install
```

## 🗄️ Step 2: Database Setup

### **Option A: Local PostgreSQL (Recommended for Development)**

1. **Install PostgreSQL locally**
   ```bash
   # On Windows (using Chocolatey)
   choco install postgresql
   
   # On macOS (using Homebrew)
   brew install postgresql
   
   # On Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib
   ```

2. **Create a local database**
   ```bash
   # Start PostgreSQL service
   # Windows: Start from Services
   # macOS: brew services start postgresql
   # Linux: sudo systemctl start postgresql
   
   # Create database and user
   psql -U postgres
   CREATE DATABASE calmconnect_dev;
   CREATE USER calmconnect_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE calmconnect_dev TO calmconnect_user;
   \q
   ```

### **Option B: Use Neon Database (Cloud PostgreSQL)**

1. **Sign up for Neon** - [https://neon.tech](https://neon.tech)
2. **Create a new project**
3. **Copy the connection string**

## ⚙️ Step 3: Environment Configuration

1. **Create environment file**
   ```bash
   cp env.example .env
   ```

2. **Configure the `.env` file** with your local settings:

```env
# Database Configuration
DATABASE_URL=postgresql://calmconnect_user:your_password@localhost:5432/calmconnect_dev

# JWT Configuration (generate secure keys)
JWT_SECRET=your-super-secure-jwt-secret-key-for-local-dev
PHONE_ENCRYPTION_KEY=phone-encryption-key-for-local-dev

# Application Configuration
NODE_ENV=development
BASE_URL=http://localhost:5000

# Optional: AI Services (for full functionality)
GEMINI_API_KEY=your-gemini-api-key

# Optional: OAuth (for Google login)
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret

# Optional: SMS Verification
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Optional: Email Service
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Optional: Payment Gateways
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

## 🗃️ Step 4: Database Migration

```bash
# Push database schema
npm run db:push
```

## 🏗️ Step 5: Build and Run

### **Development Mode (Recommended for Local Development)**

```bash
# Start development server
npm run dev
```

This will:
- Start the Express.js server on port 5000
- Enable Vite hot reloading for the frontend
- Serve both API and client from the same port

### **Production Build (Optional)**

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Step 6: Access the Application

Open your browser and navigate to:
- **Application**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 🔍 Step 7: Verify Installation

### **Check Application Status**
1. Visit http://localhost:5000
2. You should see the CalmConnect login page
3. Check the browser console for any errors

### **Test API Endpoints**
```bash
# Health check
curl http://localhost:5000/api/health

# Should return: {"status":"ok","timestamp":"..."}
```

## 🛠️ Troubleshooting

### **Common Issues and Solutions**

#### **1. Port Already in Use**
```bash
# Check what's using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process or change port in .env
PORT=5001 npm run dev
```

#### **2. Database Connection Issues**
```bash
# Check PostgreSQL is running
pg_isready -h localhost -p 5432

# Test connection
psql -h localhost -U calmconnect_user -d calmconnect_dev
```

#### **3. Node Modules Issues**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### **4. Build Errors**
```bash
# Check TypeScript compilation
npm run check

# Clear build cache
rm -rf dist
npm run build
```

## 🔧 Development Workflow

### **Making Changes**
1. **Frontend Changes**: Edit files in `client/src/`
2. **Backend Changes**: Edit files in `server/`
3. **Database Changes**: Edit `shared/schema.ts` and run `npm run db:push`

### **Hot Reloading**
- Frontend changes will automatically reload
- Backend changes require server restart (Ctrl+C, then `npm run dev`)

### **Database Changes**
```bash
# After modifying schema.ts
npm run db:push

# For production migrations
npx drizzle-kit generate
npx drizzle-kit migrate
```

## 🐳 Docker Deployment (Alternative)

If you prefer using Docker:

```bash
# Build Docker image
docker build -t calmconnect .

# Run with Docker
docker run -p 5000:5000 --env-file .env calmconnect

# Or use Docker Compose
docker-compose up
```

## 📊 Monitoring and Logs

### **View Application Logs**
```bash
# Development logs appear in terminal
# Production logs
npm start > app.log 2>&1
```

### **Database Monitoring**
```bash
# Connect to database
psql -h localhost -U calmconnect_user -d calmconnect_dev

# View tables
\dt

# Check data
SELECT * FROM users LIMIT 5;
```

## 🔐 Security Considerations for Local Development

1. **Use strong JWT secrets** (even for local development)
2. **Don't commit `.env` files** to version control
3. **Use local database** instead of production credentials
4. **Disable sensitive features** if not needed for development

## 🚀 Next Steps

Once your local deployment is working:

1. **Explore the Application**
   - Register a new account
   - Test mental health tracking features
   - Try AI-powered guidance (if configured)

2. **Set Up External Services** (Optional)
   - Configure Google OAuth for login
   - Set up Twilio for SMS verification
   - Add Gemini AI for intelligent features

3. **Customize for Your Needs**
   - Modify UI components in `client/src/components/`
   - Add new API endpoints in `server/routes.ts`
   - Extend database schema in `shared/schema.ts`

## 📞 Support

If you encounter issues:

1. **Check the logs** for error messages
2. **Verify environment variables** are correctly set
3. **Ensure all prerequisites** are installed
4. **Check the troubleshooting section** above

## 🎉 Success!

You should now have CalmConnect running locally on your machine. The application provides:

- ✅ Mental health tracking and CBT tools
- ✅ Activity and wellness monitoring
- ✅ AI-powered guidance (if configured)
- ✅ Professional counselling booking system
- ✅ Gamification and progress tracking
- ✅ Mobile-responsive design

Happy coding! 🧘‍♀️✨






