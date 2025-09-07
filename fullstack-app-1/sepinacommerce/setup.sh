#!/bin/bash

# SepinaCommerce Development Setup Script

echo "🚀 Setting up SepinaCommerce development environment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please update the .env file with your actual configuration values."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Start development services
echo "🐳 Starting development services..."
docker-compose up -d postgres redis meilisearch

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Run database migrations
echo "🗄️  Running database migrations..."
npx prisma migrate dev --name init

# Seed database with initial data
echo "🌱 Seeding database..."
npx prisma db seed

echo "✅ Development environment setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update .env file with your configuration"
echo "2. Run 'npm run dev' to start all applications"
echo "3. Visit http://localhost:4200 for storefront"
echo "4. Visit http://localhost:4201 for admin panel"
echo "5. Visit http://localhost:4202 for vendor panel"
echo "6. Visit http://localhost:3000/api/docs for API documentation"
