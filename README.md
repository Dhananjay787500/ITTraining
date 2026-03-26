# IT Training Institute - Full Stack Web Application

A comprehensive, production-ready web application for managing an IT training institute that offers On-Job Training, workshops, and internships across multiple technology domains.

## 🚀 Features

### Public-Facing Website
- **Modern Responsive Design**: Built with Angular and Tailwind CSS
- **Course Catalog**: Browse and filter courses by domain, type, and mode
- **Certificate Verification**: Public portal to verify certificate authenticity
- **Student Registration**: Easy enrollment system for new students
- **Contact & Support**: Integrated contact forms and support information

### Student Portal
- **Personal Dashboard**: Track enrolled courses and progress
- **Course Management**: View enrolled courses and materials
- **Certificate Management**: Download and share earned certificates
- **Profile Management**: Update personal information and preferences

### Admin Dashboard
- **Analytics & Reporting**: Comprehensive dashboard with key metrics
- **Student Management**: CRUD operations for student records
- **Course Management**: Create, edit, and manage training programs
- **Enrollment Tracking**: Monitor student enrollments and payments
- **Certificate Management**: Issue and manage certificates
- **Role-Based Access**: Secure admin panel with authentication

### Technical Features
- **JWT Authentication**: Secure user authentication and authorization
- **RESTful APIs**: Well-structured backend API endpoints
- **File Upload**: Support for student photos and certificates
- **Real-time Validation**: Client and server-side form validation
- **Error Handling**: Comprehensive error management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Production Ready**: Optimized for deployment and scaling

## 🛠 Technology Stack

### Frontend
- **Angular 17**: Modern framework for building dynamic web applications
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **TypeScript**: Type-safe JavaScript development
- **RxJS**: Reactive programming for handling asynchronous operations

### Backend
- **Node.js**: JavaScript runtime for server-side development
- **Express.js**: Fast and minimalist web framework
- **MongoDB**: NoSQL database for scalable data storage
- **Mongoose**: Object data modeling for MongoDB

### Authentication & Security
- **JWT (JSON Web Tokens)**: Secure authentication mechanism
- **bcryptjs**: Password hashing and security
- **Helmet**: Security middleware for Express
- **Rate Limiting**: Protection against brute force attacks

### Development Tools
- **Nodemon**: Auto-restart server during development
- **Concurrently**: Run multiple npm scripts simultaneously
- **PostCSS**: CSS transformation and optimization

## 📁 Project Structure

```
d:/Digitech/
├── client/                 # Angular frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── pages/       # Page components
│   │   │   ├── services/    # API services
│   │   │   ├── guards/      # Route guards
│   │   │   └── models/      # TypeScript interfaces
│   │   └── assets/          # Static assets
│   ├── package.json
│   ├── angular.json
│   └── tailwind.config.js
├── server/                 # Node.js backend API
│   ├── models/             # Mongoose data models
│   ├── routes/             # API route handlers
│   ├── middleware/          # Custom middleware
│   ├── uploads/            # File upload directory
│   ├── package.json
│   └── index.js
├── package.json            # Root package.json
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digitech
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/training-institute
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development
   
   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   
   # File Upload
   UPLOAD_PATH=./uploads
   MAX_FILE_SIZE=5242880
   
   # Frontend URL
   FRONTEND_URL=http://localhost:4200
   ```

4. **Start MongoDB**
   ```bash
   # For local MongoDB
   mongod
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env file
   ```

5. **Run the application**
   ```bash
   # Development mode (both frontend and backend)
   npm run dev
   
   # Or run separately:
   # Backend only
   npm run server
   
   # Frontend only
   npm run client
   ```

6. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Course Endpoints
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create course (admin only)
- `PUT /api/courses/:id` - Update course (admin only)
- `DELETE /api/courses/:id` - Delete course (admin only)
- `GET /api/courses/domains/list` - Get available domains
- `GET /api/courses/featured/list` - Get featured courses

### Student Endpoints
- `GET /api/students` - Get all students (admin only)
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student (admin only)
- `DELETE /api/students/:id` - Delete student (admin only)
- `GET /api/students/:id/dashboard` - Get student dashboard

### Enrollment Endpoints
- `POST /api/enrollments` - Create enrollment
- `GET /api/enrollments` - Get all enrollments (admin only)
- `GET /api/enrollments/my` - Get user's enrollments
- `GET /api/enrollments/:id` - Get enrollment by ID
- `PUT /api/enrollments/:id` - Update enrollment (admin only)
- `DELETE /api/enrollments/:id` - Delete enrollment (admin only)

### Certificate Endpoints
- `GET /api/certificates/verify/:certificateId` - Verify certificate (public)
- `GET /api/certificates` - Get all certificates (admin only)
- `GET /api/certificates/my` - Get user's certificates
- `POST /api/certificates` - Create certificate (admin only)
- `PUT /api/certificates/:id` - Update certificate (admin only)
- `PATCH /api/certificates/:id/revoke` - Revoke certificate (admin only)

### Admin Endpoints
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/health` - Get system health
- `GET /api/admin/analytics` - Get analytics data

## 🔐 Default Users

### Admin User
- Email: admin@ittraininginstitute.com
- Password: admin123
- Role: admin

### Test Student
- Email: student@ittraininginstitute.com
- Password: student123
- Role: student

*Note: Create these users through the registration page or directly in the database.*

## 🎯 Course Domains

The application supports the following training domains:
- **Data Science**: Machine learning, data analysis, Python, R
- **Web Development**: Frontend, Backend, Full-stack development
- **AI/ML**: Artificial Intelligence, Deep Learning, Neural Networks
- **Cybersecurity**: Network security, ethical hacking, compliance
- **Cloud Computing**: AWS, Azure, Google Cloud, DevOps

## 📄 Certificate Types

- **On-Job Training**: Industry-focused practical training
- **Workshops**: Short-term intensive programs
- **Internships**: Hands-on work experience

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRE`: Token expiration time
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend application URL

### Tailwind CSS Configuration
The application uses a custom Tailwind configuration with:
- Custom color palette
- Extended animations
- Responsive breakpoints
- Component utilities

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
cd server
npm start
```

### Environment Setup
1. Set `NODE_ENV=production` in environment
2. Use production MongoDB instance
3. Configure proper CORS settings
4. Set up SSL/HTTPS
5. Configure reverse proxy (nginx/apache)

### Docker Deployment
```dockerfile
# Dockerfile example
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@ittraininginstitute.com
- Phone: +1 (555) 123-4567
- Website: www.ittraininginstitute.com

## 🔄 Updates

The application is regularly updated with:
- New features and improvements
- Security patches
- Performance optimizations
- Bug fixes

---

**Built with ❤️ for the IT Training Institute**
