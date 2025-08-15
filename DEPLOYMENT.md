# AI Homeschool System - Deployment Guide

This guide provides comprehensive instructions for deploying the AI Homeschool System to various platforms.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Deployment Platforms](#deployment-platforms)
   - [Vercel (Recommended)](#vercel-deployment)
   - [Netlify](#netlify-deployment)
   - [AWS](#aws-deployment)
   - [Google Cloud Platform](#google-cloud-platform)
   - [DigitalOcean](#digitalocean)
   - [Docker](#docker-deployment)
4. [Database Setup](#database-setup)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment Steps](#post-deployment-steps)
7. [Monitoring and Maintenance](#monitoring-and-maintenance)
8. [Troubleshooting](#troubleshooting)

## 🚀 Prerequisites

Before deploying, ensure you have:

- Node.js 18+ installed
- npm or yarn package manager
- Git installed and configured
- Account with chosen deployment platform
- Domain name (optional, for custom domains)

## 🔧 Environment Setup

### 1. Clone the Repository
```bash
git clone https://github.com/shihan84/Ai-HomeSchooling.git
cd Ai-HomeSchooling
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Build the Application
```bash
npm run build
```

## 🌐 Deployment Platforms

### Vercel Deployment (Recommended)

Vercel is the recommended platform for Next.js applications due to its seamless integration and optimal performance.

#### Step 1: Connect to GitHub
1. Sign up at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select "Ai-HomeSchooling" repository

#### Step 2: Configure Environment Variables
In Vercel dashboard, add these environment variables:

```env
DATABASE_URL=your_database_url
NEXTAUTH_SECRET=your_secure_secret
NEXTAUTH_URL=https://your-app.vercel.app
NODE_ENV=production
```

#### Step 3: Deploy
1. Click "Deploy"
2. Vercel will automatically detect Next.js and configure settings
3. Wait for deployment to complete

#### Step 4: Database Setup (Production)
For production, use a managed database service:

**Option A: PlanetScale (Recommended)**
```env
DATABASE_URL="mysql://user:password@host/database?sslaccept=strict"
```

**Option B: Supabase**
```env
DATABASE_URL="postgresql://user:password@host/database?pgbouncer=true"
```

**Option C: Railway**
```env
DATABASE_URL="postgresql://user:password@host:port/database"
```

#### Step 5: Run Database Migrations
```bash
# Generate Prisma client
npm run db:generate

# Push schema to production database
npm run db:push

# Seed database (optional)
npm run db:seed
```

### Netlify Deployment

#### Step 1: Build Configuration
Create `netlify.toml` file:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

#### Step 2: Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18

#### Step 3: Environment Variables
Add environment variables in Netlify dashboard:
```env
DATABASE_URL=your_database_url
NEXTAUTH_SECRET=your_secure_secret
NEXTAUTH_URL=https://your-app.netlify.app
```

### AWS Deployment

#### Option A: AWS Amplify

1. **Create Amplify App**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   amplify init
   ```

2. **Deploy**
   ```bash
   amplify publish
   ```

#### Option B: AWS EC2

1. **Launch EC2 Instance**
   - Choose Amazon Linux 2 or Ubuntu
   - Configure security groups (ports 22, 80, 443)
   - Attach IAM role with necessary permissions

2. **Install Dependencies**
   ```bash
   sudo yum update -y
   curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
   sudo yum install -y nodejs git
   ```

3. **Deploy Application**
   ```bash
   git clone https://github.com/shihan84/Ai-HomeSchooling.git
   cd Ai-HomeSchooling
   npm install
   npm run build
   npm start
   ```

4. **Setup PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "ai-homeschool" -- start
   pm2 startup
   pm2 save
   ```

### Google Cloud Platform

#### Step 1: Create Cloud Run Service
```bash
# Set project
gcloud config set project YOUR_PROJECT_ID

# Build and deploy
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/ai-homeschool
gcloud run deploy --image gcr.io/YOUR_PROJECT_ID/ai-homeschool --platform managed
```

#### Step 2: Configure Environment Variables
```bash
gcloud run services update ai-homeschool --set-env-vars \
  DATABASE_URL=your_database_url,\
  NEXTAUTH_SECRET=your_secret,\
  NEXTAUTH_URL=https://your-app-url.run.app
```

### DigitalOcean

#### Step 1: Create Droplet
1. Create Ubuntu 22.04 Droplet
2. SSH into the droplet

#### Step 2: Install Dependencies
```bash
apt update
apt install -y nodejs npm git
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs
```

#### Step 3: Deploy Application
```bash
git clone https://github.com/shihan84/Ai-HomeSchooling.git
cd Ai-HomeSchooling
npm install
npm run build
npm install -g pm2
pm2 start npm --name "ai-homeschool" -- start
```

### Docker Deployment

#### Step 1: Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Step 2: Create docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/homeschool
      - NEXTAUTH_SECRET=your-secret
      - NEXTAUTH_URL=http://localhost:3000
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=homeschool
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

#### Step 3: Build and Run
```bash
docker-compose up -d --build
```

## 🗄️ Database Setup

### Production Database Options

#### 1. PlanetScale (Recommended for Vercel)
```bash
# Install PlanetScale CLI
curl -fsSL https://planetscale.com/install.sh | sh

# Create database
pscale database create homeschool ai-homeschool

# Get connection string
pscale service tokens create homeschool
```

#### 2. Supabase
```bash
# Create project at supabase.com
# Get connection string from dashboard
```

#### 3. Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and create database
railway login
railway init
railway up
```

#### 4. AWS RDS
```bash
# Create RDS instance via AWS Console
# Configure security groups
# Get connection string
```

### Database Migration
```bash
# Generate Prisma client
npm run db:generate

# Push schema to production database
npm run db:push

# Seed database (optional)
npm run db:seed
```

## 🔑 Environment Variables

### Required Variables
```env
# Database
DATABASE_URL=your_production_database_url

# Authentication
NEXTAUTH_SECRET=your_secure_random_secret
NEXTAUTH_URL=https://your-domain.com

# Environment
NODE_ENV=production
```

### Optional Variables
```env
# AI Configuration
ZAI_API_KEY=your_z_ai_api_key

# Email (if using email services)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=your-app-password
EMAIL_FROM=noreply@your-domain.com

# Analytics (optional)
GOOGLE_ANALYTICS_ID=your-ga-id
```

## 📝 Post-Deployment Steps

### 1. Domain Configuration
#### Vercel Custom Domain
1. In Vercel dashboard, go to "Settings" → "Domains"
2. Add your custom domain
3. Configure DNS records as instructed

#### Custom Domain (Other Platforms)
```bash
# A Record
your-domain.com.    IN    A    192.168.1.1

# CNAME Record
www.your-domain.com. IN    CNAME your-domain.com.
```

### 2. SSL Certificate
Most platforms provide automatic SSL. For manual setup:
```bash
# Using Certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 3. Health Checks
Create a health check endpoint:
```javascript
// src/app/api/health/route.ts
export async function GET() {
  return new Response('OK', { status: 200 });
}
```

### 4. Monitoring Setup
#### Application Monitoring
```javascript
// Add to your application
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "your-sentry-dsn",
});
```

#### Server Monitoring
```bash
# Using PM2 monitoring
pm2 monit

# Using htop
htop
```

## 📊 Monitoring and Maintenance

### 1. Application Monitoring
- **Sentry**: Error tracking and performance monitoring
- **LogRocket**: Session replay and error tracking
- **New Relic**: Application performance monitoring

### 2. Server Monitoring
- **PM2**: Process management and monitoring
- **UptimeRobot**: Uptime monitoring
- **DataDog**: Infrastructure monitoring

### 3. Database Monitoring
- **PlanetScale Insights**: Database performance
- **Supabase Logs**: Query performance
- **AWS CloudWatch**: RDS monitoring

### 4. Backup Strategy
```bash
# Database backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump $DATABASE_URL > backup_$DATE.sql
gzip backup_$DATE.sql
aws s3 cp backup_$DATE.sql.gz s3://your-backup-bucket/
```

### 5. Update Procedure
```bash
# Pull latest changes
git pull origin main

# Install dependencies
npm install

# Build application
npm run build

# Database migrations
npm run db:push

# Restart application
pm2 restart ai-homeschool
```

## 🚨 Troubleshooting

### Common Issues

#### 1. Build Failures
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Next.js cache
rm -rf .next
npm run build
```

#### 2. Database Connection Issues
```bash
# Test database connection
npx prisma db push --preview-feature

# Check environment variables
echo $DATABASE_URL
```

#### 3. Memory Issues
```bash
# Increase Node.js memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build

# Check memory usage
free -h
```

#### 4. Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 PID
```

### Log Analysis
```bash
# Application logs
pm2 logs ai-homeschool

# System logs
journalctl -u your-service-name

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Performance Optimization
```bash
# Enable compression
npm install compression
# Add to your server configuration

# Optimize images
npm install sharp
# Configure next.config.js

# Enable caching
# Configure CDN and browser caching
```

## 📞 Support

For deployment support:
- **Email**: support@morusbroadcasting.com
- **Documentation**: [Project Wiki](https://github.com/shihan84/Ai-HomeSchooling/wiki)
- **Issues**: [GitHub Issues](https://github.com/shihan84/Ai-HomeSchooling/issues)

---

**Note**: This deployment guide covers the most common deployment scenarios. For specific requirements or custom setups, please refer to the respective platform's documentation or contact support.