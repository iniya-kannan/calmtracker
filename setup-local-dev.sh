#!/bin/bash

# CalmConnect Local Development Setup Script
# This script automates the setup process for local development

echo "🧘‍♀️ CalmConnect Local Development Setup"
echo "================================================"

# Check if Node.js is installed
echo -e "\n📋 Checking Prerequisites..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js found: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js v18 or higher from https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm found: $NPM_VERSION"
else
    echo "❌ npm not found. Please install npm."
    exit 1
fi

# Check if Git is installed
if command -v git &> /dev/null; then
    GIT_VERSION=$(git --version)
    echo "✅ Git found: $GIT_VERSION"
else
    echo "❌ Git not found. Please install Git from https://git-scm.com/"
    exit 1
fi

# Install dependencies
echo -e "\n📦 Installing Dependencies..."
if npm install; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies. Please check your internet connection and try again."
    exit 1
fi

# Check if .env file exists
echo -e "\n⚙️ Checking Environment Configuration..."
if [ -f ".env" ]; then
    echo "✅ .env file found"
else
    echo "📝 Creating .env file from template..."
    if cp env.example .env; then
        echo "✅ .env file created from template"
        echo "⚠️  Please edit .env file with your configuration before running the application"
    else
        echo "❌ Failed to create .env file"
        exit 1
    fi
fi

# Check if PostgreSQL is available
echo -e "\n🗄️ Checking Database Connection..."
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL client found"
    echo "⚠️  Please ensure PostgreSQL server is running and configured in .env"
else
    echo "⚠️  PostgreSQL client not found. Please install PostgreSQL or use Neon database (cloud)"
fi

# Check TypeScript compilation
echo -e "\n🔍 Checking TypeScript Compilation..."
if npm run check; then
    echo "✅ TypeScript compilation successful"
else
    echo "❌ TypeScript compilation failed. Please check for type errors."
    exit 1
fi

# Build the application
echo -e "\n🏗️ Building Application..."
if npm run build; then
    echo "✅ Application built successfully"
else
    echo "❌ Build failed. Please check for build errors."
    exit 1
fi

echo -e "\n🎉 Setup Complete!"
echo "================================================"
echo -e "\n📋 Next Steps:"
echo "1. Edit .env file with your configuration"
echo "2. Ensure PostgreSQL is running and accessible"
echo "3. Run 'npm run dev' to start development server"
echo "4. Open http://localhost:5000 in your browser"
echo -e "\n📚 For detailed instructions, see LOCAL_DEPLOYMENT_GUIDE.md"
echo -e "\n🚀 Happy coding! 🧘‍♀️✨"






