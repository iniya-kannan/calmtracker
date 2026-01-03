# 🐳 CalmConnect Docker Quick Start

## ✅ Docker Setup Complete!

I've successfully set up the Docker deployment configuration for CalmConnect. Here's what's been created:

### **📁 Files Created:**
- `docker-compose.yml` - Production-like deployment
- `docker-compose.dev.yml` - Development deployment with hot reloading
- `Dockerfile.dev` - Development Dockerfile
- `deploy-docker.ps1` - Automated deployment script
- `DOCKER_DEPLOYMENT_GUIDE.md` - Comprehensive deployment guide

### **🚀 Quick Start (When Docker Desktop is Running):**

#### **Option 1: Automated Deployment**
```powershell
# Run the automated deployment script
.\deploy-docker.ps1
```

#### **Option 2: Manual Deployment**
```powershell
# Development environment (recommended)
docker-compose -f docker-compose.dev.yml up --build -d

# Production-like environment
docker-compose up --build -d
```

### **🌐 Access Points:**
- **CalmConnect App**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health
- **pgAdmin (Database)**: http://localhost:5050
  - Email: `admin@calmconnect.local`
  - Password: `admin123`

### **📊 Services Included:**
- ✅ **CalmConnect Application** (React + Node.js)
- ✅ **PostgreSQL Database** (with persistent storage)
- ✅ **Redis Cache** (for sessions and performance)
- ✅ **pgAdmin** (database management interface)

### **🔧 Development Features:**
- ✅ **Hot Reloading** (frontend and backend changes auto-refresh)
- ✅ **Volume Mounting** (code changes reflect immediately)
- ✅ **Database Persistence** (data survives container restarts)
- ✅ **Easy Logging** (real-time log monitoring)

### **📋 Next Steps:**

1. **Start Docker Desktop** (if not already running)
2. **Run the deployment script**: `.\deploy-docker.ps1`
3. **Choose deployment type** (Development recommended)
4. **Wait for services to start** (2-3 minutes)
5. **Access the application** at http://localhost:5000

### **🛠️ Useful Commands:**

```powershell
# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop services
docker-compose -f docker-compose.dev.yml down

# Restart services
docker-compose -f docker-compose.dev.yml restart

# Check service status
docker-compose -f docker-compose.dev.yml ps

# Access container shell
docker-compose -f docker-compose.dev.yml exec app sh
```

### **🔍 Troubleshooting:**

If you encounter issues:

1. **Docker Desktop not running**: Start Docker Desktop application
2. **Port conflicts**: Check if ports 5000, 5432, 6379, or 5050 are in use
3. **Memory issues**: Increase Docker Desktop memory limit (8GB recommended)
4. **Build failures**: Check logs with `docker-compose logs -f`

### **📚 Documentation:**
- **Full Guide**: `DOCKER_DEPLOYMENT_GUIDE.md`
- **Architecture**: `ARCHITECTURE.md`
- **Use Cases**: `USE_CASE_DIAGRAM.md`

## 🎉 Ready to Deploy!

Once Docker Desktop is running, you can start the deployment with:

```powershell
.\deploy-docker.ps1
```

The script will guide you through the deployment process and provide all necessary access information.

Happy coding! 🧘‍♀️✨






