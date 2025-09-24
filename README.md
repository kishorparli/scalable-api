# Scalable REST API with Authentication & Role-Based Access

A full-stack application built with Node.js/Express backend and React frontend, featuring JWT authentication, role-based access control, and a task management system.

## 🚀 Features

### Backend Features
- ✅ **User Authentication**: JWT-based authentication with password hashing
- ✅ **Role-Based Access Control**: User and Admin roles with different permissions
- ✅ **CRUD APIs**: Complete task management with filtering and pagination
- ✅ **API Versioning**: RESTful API with versioning (`/api/v1/`)
- ✅ **Input Validation**: Comprehensive validation using express-validator
- ✅ **Security**: Helmet, CORS, rate limiting, and input sanitization
- ✅ **API Documentation**: Swagger/OpenAPI documentation
- ✅ **Database**: MongoDB with Mongoose ODM
- ✅ **Error Handling**: Centralized error handling with proper HTTP status codes

### Frontend Features
- ✅ **React with TypeScript**: Modern React with TypeScript for type safety
- ✅ **Authentication UI**: Login and registration forms with validation
- ✅ **Protected Routes**: Route protection based on authentication status
- ✅ **Task Management**: Full CRUD operations for tasks
- ✅ **User Management**: Admin panel for user management
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **Real-time Feedback**: Toast notifications for user actions
- ✅ **Form Validation**: Client-side form validation with react-hook-form

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **Swagger** - API documentation
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
backend-project/
├── server.js                 # Main server file
├── package.json              # Backend dependencies
├── env.example               # Environment variables template
├── models/                   # Database models
│   ├── User.js              # User model
│   └── Task.js              # Task model
├── middleware/              # Custom middleware
│   ├── auth.js              # Authentication middleware
│   └── validation.js        # Input validation middleware
├── routes/                  # API routes
│   ├── auth.js              # Authentication routes
│   ├── tasks.js             # Task management routes
│   └── users.js             # User management routes
└── client/                  # React frontend
    ├── public/              # Static files
    ├── src/
    │   ├── components/      # Reusable components
    │   ├── pages/          # Page components
    │   ├── context/        # React context
    │   ├── services/       # API services
    │   ├── types/          # TypeScript types
    │   └── App.tsx         # Main app component
    └── package.json        # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend-project
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/scalable-api
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   ```

5. **Start MongoDB**
   - Local: Make sure MongoDB is running on your system
   - Atlas: Use your MongoDB Atlas connection string

6. **Start the application**
   
   **Option 1: Start both servers separately**
   ```bash
   # Terminal 1 - Backend
   npm run dev
   
   # Terminal 2 - Frontend
   npm run client
   ```
   
   **Option 2: Use the provided scripts**
   ```bash
   # Start backend only
   npm run server
   
   # Start frontend only
   npm run client
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Documentation: http://localhost:5000/api-docs

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | Login user | No |
| GET | `/api/v1/auth/me` | Get current user | Yes |
| POST | `/api/v1/auth/logout` | Logout user | Yes |

### Task Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/tasks` | Get all tasks (with pagination) | Yes |
| GET | `/api/v1/tasks/:id` | Get specific task | Yes |
| POST | `/api/v1/tasks` | Create new task | Yes |
| PUT | `/api/v1/tasks/:id` | Update task | Yes |
| DELETE | `/api/v1/tasks/:id` | Delete task | Yes |
| PATCH | `/api/v1/tasks/:id/archive` | Archive task | Yes |

### User Management Endpoints (Admin Only)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/users` | Get all users | Admin |
| GET | `/api/v1/users/:id` | Get specific user | Admin |
| PUT | `/api/v1/users/:id` | Update user | Admin |
| DELETE | `/api/v1/users/:id` | Delete user | Admin |
| PATCH | `/api/v1/users/:id/deactivate` | Deactivate user | Admin |
| PATCH | `/api/v1/users/:id/activate` | Activate user | Admin |

## 🔐 Authentication & Authorization

### User Roles
- **User**: Can manage their own tasks and profile
- **Admin**: Can manage all users and tasks

### JWT Token
- Tokens are included in the `Authorization` header as `Bearer <token>`
- Default expiration: 7 days
- Automatically refreshed on API calls

### Protected Routes
- All task and user management endpoints require authentication
- Admin-only endpoints check for admin role
- Users can only access their own resources (unless admin)

## 🎨 Frontend Features

### Pages
- **Login/Register**: Authentication forms with validation
- **Dashboard**: Overview of tasks and statistics
- **Tasks**: Task list with filtering and pagination
- **Task Form**: Create/edit tasks with full validation
- **Users**: Admin panel for user management
- **Profile**: User profile management

### Key Features
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Toast notifications for all actions
- **Form Validation**: Client-side validation with error messages
- **Loading States**: Loading spinners and disabled states
- **Error Handling**: Graceful error handling with user feedback

## 🔒 Security Features

### Backend Security
- **Password Hashing**: bcryptjs with salt rounds
- **JWT Security**: Secure token generation and validation
- **Input Validation**: Comprehensive validation on all inputs
- **Rate Limiting**: Prevents abuse with request limits
- **CORS**: Configured for specific origins
- **Helmet**: Security headers
- **SQL Injection Protection**: Mongoose ODM prevents NoSQL injection

### Frontend Security
- **Token Storage**: Secure localStorage for JWT tokens
- **Route Protection**: Protected routes based on authentication
- **Input Sanitization**: Form validation prevents malicious input
- **XSS Protection**: React's built-in XSS protection

## 🚀 Deployment

### Environment Variables
Make sure to set the following environment variables in production:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend-domain.com
```

### Production Build
```bash
# Build frontend
cd client
npm run build

# Start production server
npm start
```

## 🧪 Testing

### API Testing
Use the Swagger documentation at `/api-docs` to test all endpoints.

### Manual Testing
1. Register a new user
2. Login with credentials
3. Create tasks
4. Test role-based access (create admin user manually in database)
5. Test all CRUD operations

## 📝 API Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information (development only)"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using Node.js, Express, React, and TypeScript**
