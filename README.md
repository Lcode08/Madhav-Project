# Payplex User Management System

Full-stack React + Node.js + MongoDB application for user management with role-based access control.

## Features

- Admin/User login with role-based routing
- User registration with profile photo upload
- Admin dashboard with user management table
- User status toggle (Active/Inactive)
- Inactive users cannot login
- User profile view and edit
- Modern UI with animations and responsive design

## Tech Stack

### Frontend
- React 18.2.0
- Vite 5.0.8
- React Router v6
- Material UI (MUI)
- Tailwind CSS
- Framer Motion
- Axios
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## Project Structure

```
payplex_Assignment/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   └── UserDashboard.jsx
│   │   │   └── Layout/
│   │   │       ├── Navbar.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Admin.jsx
│   │   │   └── User.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                 # Backend Node.js application
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── authController.js
    │   └── userController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   └── User.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── userRoutes.js
    ├── server.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd payplex_Assignment
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure Environment Variables**

   **Create a `.env` file in the `server` directory:**
   
   You can copy the example file:
   ```bash
   cd server
   cp env.example .env
   ```
   
   Or manually create a `.env` file in the `server/` folder with:
   ```env
   MONGO_URI=mongodb://localhost:27017/payplex_db
   JWT_SECRET=a868e2cd9d7418c5f3a9497893c1af3d7bbd6bac433b0010585f5dec34a13567ed08b1d8851b77d6f29a1877c138bb2db74497de9efef2277ecc523a81c246f3
   PORT=5000
   ```

   **For MongoDB Atlas (cloud database), use:**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/payplex_db?retryWrites=true&w=majority
   JWT_SECRET=a868e2cd9d7418c5f3a9497893c1af3d7bbd6bac433b0010585f5dec34a13567ed08b1d8851b77d6f29a1877c138bb2db74497de9efef2277ecc523a81c246f3
   PORT=5000
   ```
   
   ⚠️ **Important:** The JWT_SECRET above is a secure random string. For production, generate your own using:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd server
   npm start
   ```
   Server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "address": "123 Main St",
    "contactNumber": "1234567890",
    "dateOfBirth": "1990-01-01",
    "profilePhoto": "base64_encoded_image"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### User Routes (`/api/users`)

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `PUT /api/users/:id/status` - Update user status (Admin only)
  ```json
  {
    "status": "active" // or "inactive"
  }
  ```

## User Roles

- **User**: Can view and edit their own profile
- **Admin**: Can view all users and toggle their status

## UI Highlights

### Design Features
- Gradient backgrounds with purple-blue theme
- Glassmorphism effects on cards
- Smooth animations and transitions
- Professional data tables with Material UI DataGrid
- Responsive design for mobile, tablet, and desktop
- Custom scrollbars
- Icon integration throughout the UI

### User Experience
- Form validation with helpful error messages
- Image preview before upload
- Loading states for better feedback
- Confirmation dialogs for critical actions
- Toast notifications for all actions
- Protected routes with automatic redirects

## Testing

1. **Create Admin User** (First Time Setup):
   ```bash
   cd server
   node createAdmin.js
   ```
   Default admin credentials:
   - Email: `admin@payplex.com`
   - Password: `admin123`
   ⚠️ **Change the password after first login!**

2. **Register a new user**:
   - Go to `/register`
   - Fill in all fields including profile photo
   - Submit the form

3. **Login**:
   - Use registered credentials (or admin credentials)
   - You'll be redirected to appropriate dashboard based on role

4. **Admin Features**:
   - View all users in the table
   - Toggle user status using the switch
   - Confirm status changes in the modal

## Notes

- Profile photos are stored as Base64 encoded strings in MongoDB
- Passwords are hashed using bcryptjs before storage
- JWT tokens expire after 30 days
- Inactive users cannot log in (enforced in backend)
- All API routes except register/login require authentication

## Deployment

### Backend Deployment
1. Set environment variables in your hosting platform
2. Ensure MongoDB connection string is accessible
3. Deploy to platforms like Heroku, Railway, or Render

### Frontend Deployment
1. Build the production bundle:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or AWS S3

## License

Created for Payplex Technical Round Assignment.

