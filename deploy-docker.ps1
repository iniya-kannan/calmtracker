# CalmConnect Docker Deployment Script
# This script automates the Docker deployment process

Write-Host "🐳 CalmConnect Docker Deployment" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Check if Docker is installed and running
Write-Host "`n📋 Checking Docker Installation..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "✅ Docker found: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker not found. Please install Docker Desktop from https://www.docker.com/products/docker-desktop/" -ForegroundColor Red
    exit 1
}

# Check if Docker is running
try {
    docker info | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop." -ForegroundColor Red
    exit 1
}

# Check if Docker Compose is available
try {
    $composeVersion = docker-compose --version
    Write-Host "✅ Docker Compose found: $composeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker Compose not found. Please install Docker Compose." -ForegroundColor Red
    exit 1
}

# Ask user for deployment type
Write-Host "`n🚀 Choose Deployment Type:" -ForegroundColor Yellow
Write-Host "1. Development (with hot reloading)" -ForegroundColor White
Write-Host "2. Production-like" -ForegroundColor White
$choice = Read-Host 'Enter your choice (1 or 2)'

if ($choice -eq "1") {
    $composeFile = "docker-compose.dev.yml"
    $environment = "Development"
} elseif ($choice -eq "2") {
    $composeFile = "docker-compose.yml"
    $environment = "Production-like"
} else {
    Write-Host "❌ Invalid choice. Exiting." -ForegroundColor Red
    exit 1
}

Write-Host "`n🏗️ Starting $environment Environment..." -ForegroundColor Yellow

# Stop any existing containers
Write-Host "Stopping existing containers..." -ForegroundColor Cyan
docker-compose -f $composeFile down 2>$null

# Build and start services
Write-Host "Building and starting services..." -ForegroundColor Cyan
try {
    docker-compose -f $composeFile up --build -d
    Write-Host "✅ Services started successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to start services. Check the logs above." -ForegroundColor Red
    exit 1
}

# Wait for services to be ready
Write-Host "`n⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Check service status
Write-Host "`n📊 Service Status:" -ForegroundColor Yellow
docker-compose -f $composeFile ps

# Initialize database
Write-Host "`n🗄️ Initializing Database..." -ForegroundColor Yellow
try {
    docker-compose -f $composeFile exec app npm run db:push
    Write-Host "✅ Database initialized successfully" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Database initialization failed. You may need to run it manually." -ForegroundColor Yellow
}

# Test application
Write-Host "`n🔍 Testing Application..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing -TimeoutSec 10
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Application is responding" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Application responded with status: $($response.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠️  Application health check failed. It may still be starting up." -ForegroundColor Yellow
}

Write-Host "`n🎉 Deployment Complete!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host "`n🌐 Access Points:" -ForegroundColor Yellow
Write-Host "• CalmConnect Application: http://localhost:5000" -ForegroundColor White
Write-Host "• API Health Check: http://localhost:5000/api/health" -ForegroundColor White
Write-Host "• pgAdmin (Database): http://localhost:5050" -ForegroundColor White
Write-Host "  - Email: admin@calmconnect.local" -ForegroundColor White
Write-Host "  - Password: admin123" -ForegroundColor White

Write-Host "`n📋 Useful Commands:" -ForegroundColor Yellow
Write-Host "• View logs: docker-compose -f $composeFile logs -f" -ForegroundColor White
Write-Host "• Stop services: docker-compose -f $composeFile down" -ForegroundColor White
Write-Host "• Restart services: docker-compose -f $composeFile restart" -ForegroundColor White

Write-Host "`n📚 For detailed instructions, see DOCKER_DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan
Write-Host "`n🚀 Happy coding! 🧘‍♀️✨" -ForegroundColor Green
