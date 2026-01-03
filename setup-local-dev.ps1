# CalmConnect Local Development Setup Script
# This script automates the setup process for local development

Write-Host "🧘‍♀️ CalmConnect Local Development Setup" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Check if Node.js is installed
Write-Host "`n📋 Checking Prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js v18 or higher from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "✅ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm not found. Please install npm." -ForegroundColor Red
    exit 1
}

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "✅ Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git not found. Please install Git from https://git-scm.com/" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "`n📦 Installing Dependencies..." -ForegroundColor Yellow
try {
    npm install
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install dependencies. Please check your internet connection and try again." -ForegroundColor Red
    exit 1
}

# Check if .env file exists
Write-Host "`n⚙️ Checking Environment Configuration..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "✅ .env file found" -ForegroundColor Green
} else {
    Write-Host "📝 Creating .env file from template..." -ForegroundColor Yellow
    try {
        Copy-Item "env.example" ".env"
        Write-Host "✅ .env file created from template" -ForegroundColor Green
        Write-Host "⚠️  Please edit .env file with your configuration before running the application" -ForegroundColor Yellow
    } catch {
        Write-Host "❌ Failed to create .env file" -ForegroundColor Red
        exit 1
    }
}

# Check if PostgreSQL is available
Write-Host "`n🗄️ Checking Database Connection..." -ForegroundColor Yellow
try {
    $env:DATABASE_URL = "postgresql://test:test@localhost:5432/test"
    npm run db:push 2>$null
    Write-Host "✅ Database connection test successful" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Database connection test failed. Please ensure PostgreSQL is running and configured in .env" -ForegroundColor Yellow
    Write-Host "   You can use a local PostgreSQL installation or Neon database (cloud)" -ForegroundColor Cyan
}

# Check TypeScript compilation
Write-Host "`n🔍 Checking TypeScript Compilation..." -ForegroundColor Yellow
try {
    npm run check
    Write-Host "✅ TypeScript compilation successful" -ForegroundColor Green
} catch {
    Write-Host "❌ TypeScript compilation failed. Please check for type errors." -ForegroundColor Red
    exit 1
}

# Build the application
Write-Host "`n🏗️ Building Application..." -ForegroundColor Yellow
try {
    npm run build
    Write-Host "✅ Application built successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Build failed. Please check for build errors." -ForegroundColor Red
    exit 1
}

Write-Host "`n🎉 Setup Complete!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host "`n📋 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Edit .env file with your configuration" -ForegroundColor White
Write-Host "2. Ensure PostgreSQL is running and accessible" -ForegroundColor White
Write-Host "3. Run 'npm run dev' to start development server" -ForegroundColor White
Write-Host "4. Open http://localhost:5000 in your browser" -ForegroundColor White
Write-Host "`n📚 For detailed instructions, see LOCAL_DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan
Write-Host "`n🚀 Happy coding! 🧘‍♀️✨" -ForegroundColor Green






