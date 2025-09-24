@echo off
echo Setting up Local MongoDB for Development...
echo.

echo Option 1: Install MongoDB Community Server
echo 1. Download from: https://www.mongodb.com/try/download/community
echo 2. Install MongoDB
echo 3. Start service: net start MongoDB
echo.

echo Option 2: Use Docker (if you have Docker installed)
echo docker run -d -p 27017:27017 --name mongodb mongo:latest
echo.

echo Option 3: Use MongoDB Atlas (Cloud)
echo 1. Go to: https://cloud.mongodb.com
echo 2. Create a free cluster
echo 3. Create database user
echo 4. Whitelist your IP
echo 5. Get connection string
echo.

echo After setting up MongoDB, copy env.example to .env:
echo copy env.example .env
echo.

echo Then start the server:
echo npm run dev
echo.

pause
