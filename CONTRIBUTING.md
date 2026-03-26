# Contributing to IT Training Institute Website

Thank you for your interest in contributing to our IT Training Institute website! This guide will help you get started with contributing to this project.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5.0 or higher)
- Git
- Basic knowledge of Angular, Node.js, and MongoDB

### Setup Instructions
1. Fork this repository
2. Clone your forked repository:
   ```bash
   git clone https://github.com/your-username/it-training-institute.git
   cd it-training-institute
   ```
3. Install dependencies:
   ```bash
   npm run install-all
   ```
4. Set up your environment variables (copy `server/.env.example` to `server/.env`)
5. Start the development server:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
├── client/                 # Angular frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── pages/       # Page components
│   │   │   ├── services/    # API services
│   │   │   ├── guards/      # Route guards
│   │   │   └── models/      # TypeScript interfaces
│   │   └── assets/          # Static assets
├── server/                 # Node.js backend API
│   ├── models/             # Mongoose data models
│   ├── routes/             # API route handlers
│   ├── middleware/          # Custom middleware
│   └── uploads/            # File upload directory
└── docs/                   # Documentation
```

## 🛠 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow Angular style guide for frontend code
- Use descriptive variable and function names
- Add comments for complex logic

### Git Workflow
1. Create a new branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes
3. Test your changes thoroughly
4. Commit your changes:
   ```bash
   git commit -m "feat: add your feature description"
   ```
5. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
6. Create a pull request

### Commit Message Convention
We use conventional commits format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Examples:
- `feat: add student dashboard analytics`
- `fix: resolve certificate verification bug`
- `docs: update API documentation`

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node.js version)

## ✨ Feature Requests

For new features:
- Describe the feature clearly
- Explain the use case and benefit
- Consider if it fits the project goals
- Provide implementation suggestions if possible

## 🧪 Testing

### Frontend Testing
```bash
cd client
ng test
```

### Backend Testing
```bash
cd server
npm test
```

### Manual Testing Checklist
- [ ] All forms validate correctly
- [ ] Authentication works properly
- [ ] API endpoints return correct data
- [ ] Responsive design works on mobile
- [ ] Error handling works gracefully

## 📝 Documentation

- Update README.md for major changes
- Add inline comments for complex code
- Update API documentation for backend changes
- Create/update user guides for new features

## 🔧 Environment Setup

### Development Environment
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/training-institute
JWT_SECRET=your-development-secret
FRONTEND_URL=http://localhost:4200
```

### Production Environment
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-production-db
JWT_SECRET=your-production-secret
FRONTEND_URL=https://your-domain.com
```

## 🚀 Deployment

### Development Deployment
```bash
npm run build
npm start
```

### Production Deployment
1. Build the frontend:
   ```bash
   cd client
   ng build --prod
   ```
2. Set production environment variables
3. Start the server:
   ```bash
   cd server
   npm start
   ```

## 🤝 Code Review Process

1. All pull requests require review
2. Ensure tests pass
3. Update documentation if needed
4. Maintain code quality standards
5. Request changes politely and constructively

## 📋 Pull Request Template

Use this template for your pull requests:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested manually
- [ ] Added automated tests
- [ ] All tests pass

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or clearly documented)
```

## 🚨 Important Notes

- Never commit sensitive data (API keys, passwords)
- Always test before submitting PR
- Follow the existing code patterns
- Ask questions if unsure about anything
- Be respectful and constructive in reviews

## 📞 Getting Help

- Create an issue for bugs or questions
- Check existing issues before creating new ones
- Join our development discussions
- Refer to documentation for common issues

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to the IT Training Institute website! 🎉
