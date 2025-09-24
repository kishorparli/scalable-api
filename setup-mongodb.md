# MongoDB Setup Guide

## Option 1: Use Local MongoDB (Recommended for Development)

### Install MongoDB Locally

**Windows:**
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

**Or use MongoDB via Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Update your .env file:
```env
MONGODB_URI=mongodb://localhost:27017/scalable-api
```

## Option 2: Fix MongoDB Atlas Connection

### Step 1: Create Database User
1. Go to MongoDB Atlas Dashboard
2. Navigate to "Database Access"
3. Click "Add New Database User"
4. Create a user with:
   - Username: `kishorparali`
   - Password: `kishor12345`
   - Database User Privileges: "Read and write to any database"

### Step 2: Whitelist IP Address
1. Go to "Network Access"
2. Click "Add IP Address"
3. Add your current IP or use `0.0.0.0/0` for all IPs (less secure)

### Step 3: Get Correct Connection String
1. Go to "Clusters"
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your actual password
6. Replace `<dbname>` with `scalable-api`

### Step 4: Update .env file
```env
MONGODB_URI=mongodb+srv://kishorparali:kishor12345@cluster0.wngkawo.mongodb.net/scalable-api?retryWrites=true&w=majority
```

## Quick Test

After setting up MongoDB, test the connection:
```bash
npm run dev
```

You should see:
```
MongoDB connected successfully
Server running on port 5000
```
