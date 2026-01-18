# AUTH-TUTORIAL - MERN Stack Authentication App

A full-stack authentication application built with MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- User Registration with Email Verification
- User Login/Logout
- Password Reset Functionality
- JWT Token Authentication
- Email Templates (Thai & English)
- Password Strength Meter
- Responsive UI with Tailwind CSS

## Project Structure

```
AUTH-TUTORIAL2/
├── backend/           # Express.js API server
│   ├── controllers/   # Route controllers
│   ├── models/        # MongoDB models
│   ├── routes/        # API routes
│   ├── middleware/    # Custom middleware
│   ├── mailtrap/      # Email service
│   └── utils/         # Utility functions
├── frontend/          # React application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/     # Page components
│   │   └── ...
│   └── ...
```

## Setup Instructions

### Backend Setup
1. Navigate to project root
2. Install dependencies: `npm install`
3. Create `.env` file with required environment variables
4. Start the server: `npm start`

### Frontend Setup
1. Navigate to frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
FROM_EMAIL=your_from_email
```

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Nodemailer for email services

### Frontend
- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React (icons)

## API Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `GET /api/auth/check-auth` - Check authentication status

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.