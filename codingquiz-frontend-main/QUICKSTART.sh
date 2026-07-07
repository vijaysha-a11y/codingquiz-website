#!/bin/bash
# Quick Start Guide - Online Quiz Application Frontend

echo "======================================"
echo "🎉 Online Quiz Application Frontend 🎉"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${BLUE}Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Please install Node.js v14+${NC}"
    exit 1
fi
NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js $NODE_VERSION found${NC}"
echo ""

# Check npm
echo -e "${BLUE}Checking npm installation...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm not found. Please install npm${NC}"
    exit 1
fi
NPM_VERSION=$(npm -v)
echo -e "${GREEN}✓ npm $NPM_VERSION found${NC}"
echo ""

# Install dependencies
echo -e "${BLUE}Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Show configuration
echo -e "${YELLOW}⚙️  Configuration:${NC}"
echo "Backend API: http://localhost:8080"
echo "Frontend URL: http://localhost:3000"
echo ""

# Show instructions
echo -e "${BLUE}🚀 To start the development server:${NC}"
echo "npm start"
echo ""

echo -e "${BLUE}🏗️  To build for production:${NC}"
echo "npm run build"
echo ""

echo -e "${BLUE}🧪 To run tests:${NC}"
echo "npm test"
echo ""

echo -e "${YELLOW}📝 Important Notes:${NC}"
echo "1. Make sure the backend server is running on port 8080"
echo "2. The frontend will run on port 3000"
echo "3. Register a new account or login with existing credentials"
echo "4. Check browser console (F12) for any errors"
echo ""

echo -e "${GREEN}Ready to start! 🎉${NC}"
