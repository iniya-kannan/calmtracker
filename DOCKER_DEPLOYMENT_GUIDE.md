# CalmConnect - Docker Local Deployment Guide

## 🐳 Quick Start: Docker Deployment

This guide will help you deploy CalmConnect locally using Docker with all necessary services.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### **Required Software**
- **Docker Desktop** - [Download here](https://www.docker.com/products/docker-desktop/)
- **Docker Compose** (included with Docker Desktop)
- **Git** - [Download here](https://git-scm.com/)

### **System Requirements**
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 2GB free space
- **OS**: Windows 10/11, macOS 10.15+, or Linux

## 🚀 Quick Deployment

### **Option 1: Production-like Deployment**

```bash
# Clone the repository (if not already done)
git clone <your-repository-url>
cd CalmConnect

# Start all services
docker-compose up -d

# Check service status
docker-compose ps

# View logs
docker-compose logs -f app
```

### **Option 2: Development Deployment (Recommended)**

```bash
# Start development environment with hot reloading
docker-compose -f docker-compose.dev.yml up -d

# Check service status
docker-compose -f docker-compose.dev.yml ps

# View logs
docker-compose -f docker-compose.dev.yml logs -f app
```

## 🌐 Access the Application

Once deployed, you can access:

- **CalmConnect Application**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health
- **pgAdmin (Database Management)**: http://localhost:5050
  - Email: `admin@calmconnect.local`
  - Password: `admin123`

## 📊 Service Architecture

The Docker deployment includes:

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              DOCKER SERVICES                                        │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   CalmConnect   │  │   PostgreSQL    │  │     Redis       │  │    pgAdmin      │ │
│  │   Application   │  │   Database      │  │   (Sessions)    │  │   (DB Admin)    │ │
│  │   (Port 5000)   │  │   (Port 5432)   │  │   (Port 6379)   │  │   (Port 5050)   │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                                     │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐ │
│  │                              DOCKER NETWORK                                     │ │
│  │                              calmconnect-network                                │ │
│  └─────────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## 🔧 Detailed Deployment Steps

### **Step 1: Verify Docker Installation**

```bash
# Check Docker version
docker --version

# Check Docker Compose version
docker-compose --version

# Verify Docker is running
docker info
```

### **Step 2: Clone and Navigate to Project**

```bash
# Clone repository
git clone <your-repository-url>
cd CalmConnect

# Verify project structure
ls -la
```

### **Step 3: Build and Start Services**

#### **Development Environment (Recommended)**
```bash
# Build and start all services
docker-compose -f docker-compose.dev.yml up --build -d

# Check service status
docker-compose -f docker-compose.dev.yml ps

# View logs for all services
docker-compose -f docker-compose.dev.yml logs -f
```

#### **Production-like Environment**
```bash
# Build and start all services
docker-compose up --build -d

# Check service status
docker-compose ps

# View logs for all services
docker-compose logs -f
```

### **Step 4: Initialize Database**

```bash
# Run database migrations
docker-compose exec app npm run db:push

# Or for development
docker-compose -f docker-compose.dev.yml exec app npm run db:push
```

### **Step 5: Verify Deployment**

```bash
# Check if application is responding
curl http://localhost:5000/api/health

# Check database connection
docker-compose exec postgres pg_isready -U calmconnect_user -d calmconnect_dev

# Check Redis connection
docker-compose exec redis redis-cli ping
```

## 🛠️ Development Workflow

### **Making Changes with Hot Reload**

1. **Start development environment**:
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

2. **Make changes to your code**:
   - Frontend changes in `client/src/` will auto-reload
   - Backend changes in `server/` will auto-restart

3. **View logs in real-time**:
   ```bash
   docker-compose -f docker-compose.dev.yml logs -f app
   ```

### **Database Management**

#### **Using pgAdmin**
1. Open http://localhost:5050
2. Login with `admin@calmconnect.local` / `admin123`
3. Add server:
   - Host: `postgres`
   - Port: `5432`
   - Database: `calmconnect_dev`
   - Username: `calmconnect_user`
   - Password: `calmconnect_password`

#### **Using Command Line**
```bash
# Connect to database
docker-compose exec postgres psql -U calmconnect_user -d calmconnect_dev

# Run SQL commands
docker-compose exec postgres psql -U calmconnect_user -d calmconnect_dev -c "SELECT * FROM users;"
```

### **Running Commands Inside Containers**

```bash
# Run npm commands in app container
docker-compose exec app npm run build
docker-compose exec app npm run check

# Access shell in app container
docker-compose exec app sh

# Run database commands
docker-compose exec app npm run db:push
```

## 📊 Monitoring and Logs

### **View Service Logs**

```bash
# View all service logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f app
docker-compose logs -f postgres
docker-compose logs -f redis

# View last 100 lines
docker-compose logs --tail=100 app
```

### **Service Health Checks**

```bash
# Check all services status
docker-compose ps

# Check service health
docker-compose exec postgres pg_isready -U calmconnect_user -d calmconnect_dev
docker-compose exec redis redis-cli ping
curl http://localhost:5000/api/health
```

### **Resource Usage**

```bash
# Check container resource usage
docker stats

# Check disk usage
docker system df
```

## 🔧 Troubleshooting

### **Common Issues and Solutions**

#### **1. Port Already in Use**
```bash
# Check what's using the ports
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # macOS/Linux

# Stop conflicting services or change ports in docker-compose.yml
```

#### **2. Database Connection Issues**
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# Check PostgreSQL logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

#### **3. Application Won't Start**
```bash
# Check application logs
docker-compose logs app

# Rebuild application
docker-compose build app

# Restart application
docker-compose restart app
```

#### **4. Permission Issues**
```bash
# Fix file permissions (Linux/macOS)
sudo chown -R $USER:$USER .

# Rebuild containers
docker-compose down
docker-compose up --build -d
```

#### **5. Memory Issues**
```bash
# Check available memory
docker system df

# Clean up unused resources
docker system prune -a

# Increase Docker memory limit in Docker Desktop settings
```

## 🧹 Cleanup and Maintenance

### **Stop Services**
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: This will delete all data)
docker-compose down -v
```

### **Clean Up Docker Resources**
```bash
# Remove unused containers, networks, and images
docker system prune

# Remove all unused resources including volumes
docker system prune -a --volumes
```

### **Update Services**
```bash
# Pull latest images
docker-compose pull

# Rebuild and restart services
docker-compose up --build -d
```

## 🔐 Security Considerations

### **Production Deployment**
1. **Change default passwords** in docker-compose.yml
2. **Use environment files** for sensitive data
3. **Enable SSL/TLS** for production
4. **Restrict network access** to necessary ports only
5. **Regular security updates** for base images

### **Environment Variables**
Create a `.env` file for sensitive data:
```env
POSTGRES_PASSWORD=your-secure-password
JWT_SECRET=your-super-secure-jwt-secret
PHONE_ENCRYPTION_KEY=your-secure-encryption-key
```

## 📈 Scaling and Performance

### **Resource Limits**
Add resource limits to docker-compose.yml:
```yaml
services:
  app:
    deploy:
      resources:
        limits:
          memory: 1G
          cpus: '0.5'
        reservations:
          memory: 512M
          cpus: '0.25'
```

### **Load Balancing**
For production, consider using:
- **Nginx** as reverse proxy
- **Docker Swarm** for orchestration
- **Kubernetes** for large-scale deployments

## 🎉 Success!

Your CalmConnect application is now running locally with Docker! You have:

- ✅ **Full-stack application** with hot reloading
- ✅ **PostgreSQL database** with pgAdmin interface
- ✅ **Redis cache** for sessions and performance
- ✅ **Isolated environment** for development
- ✅ **Easy deployment** and cleanup

## 📞 Support

If you encounter issues:

1. **Check the logs**: `docker-compose logs -f`
2. **Verify Docker is running**: `docker info`
3. **Check service status**: `docker-compose ps`
4. **Review the troubleshooting section** above

## 🚀 Next Steps

Once your Docker deployment is working:

1. **Explore the Application**
   - Register a new account
   - Test mental health tracking features
   - Try AI-powered guidance (if configured)

2. **Customize Configuration**
   - Modify environment variables
   - Add external service integrations
   - Configure SSL/TLS for production

3. **Scale for Production**
   - Set up proper monitoring
   - Configure backups
   - Implement CI/CD pipeline

Happy coding! 🧘‍♀️✨






