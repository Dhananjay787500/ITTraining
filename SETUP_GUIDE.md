# 🚀 COMPLETE SETUP GUIDE - IT Training Institute Website

This guide will help you set up and run the website step-by-step, even if you're non-technical.

## 📋 BEFORE YOU START - CHECKLIST

- [ ] You have Windows 10/11 or macOS
- [ ] You have administrator rights on your computer
- [ ] You have internet connection
- [ ] You have at least 2GB free disk space

---

## 🛠️ STEP 1: INSTALL REQUIRED SOFTWARE

### 1.1 Install Node.js (Most Important)
Node.js is the engine that runs our website.

**For Windows Users:**
1. Go to: https://nodejs.org/
2. Click the **LTS** button (it's usually green)
3. Download the Windows installer (.msi file)
4. Run the downloaded file
5. Click "Next" through all options (accept defaults)
6. Click "Install" and wait
7. Click "Finish"

**To verify installation:**
1. Press **Windows Key + R**
2. Type `cmd` and press Enter
3. Type `node --version` and press Enter
4. You should see something like `v18.17.0`

### 1.2 Install MongoDB (Database)
MongoDB stores all our website data (students, courses, etc.)

**Option A: Local Installation (Recommended for beginners)**
1. Go to: https://www.mongodb.com/try/download/community
2. Select "Windows" from the dropdown
3. Download the .msi file
4. Run the installer
5. Choose "Complete" installation
6. Install as a Windows Service (recommended)
7. Click "Install"

**Option B: Cloud Database (Easier, no installation)**
1. Go to: https://www.mongodb.com/atlas
2. Click "Try Free" and create an account
3. Create a free cluster
4. Get your connection string (looks like `mongodb+srv://...`)
5. We'll use this later

**To verify local MongoDB:**
1. Open Command Prompt (Windows Key + R, type `cmd`)
2. Type `mongod --version` and press Enter
3. You should see version information

---

## 📁 STEP 2: DOWNLOAD AND SET UP PROJECT

### 2.1 Download the Project Files
1. Create a new folder on your Desktop called `ITTraining`
2. Copy all the project files into this folder
3. Make sure you have these main folders:
   - `server/` (backend code)
   - `client/` (website code)
   - `package.json` (main configuration)

### 2.2 Install Project Dependencies
1. Open Command Prompt
2. Navigate to your project folder:
   ```
   cd Desktop\ITTraining
   ```
3. Run this command to install everything:
   ```
   npm run install-all
   ```
4. Wait for this to complete (may take 5-10 minutes)
5. If you see any red errors, just continue

---

## ⚙️ STEP 3: CONFIGURE THE APPLICATION

### 3.1 Create Environment Configuration
1. In your project folder, go to `server/`
2. Create a new file called `.env` (yes, just `.env` with no name before the dot)
3. Open this file in Notepad and paste this:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/training-institute
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:4200

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

### 3.2 Update Database Connection (If using MongoDB Atlas)
If you chose cloud MongoDB in Step 1.2:
1. Find the line `MONGODB_URI=mongodb://localhost:27017/training-institute`
2. Replace it with your Atlas connection string
3. Make sure to include your username and password

---

## 🚀 STEP 4: START THE WEBSITE

### 4.1 Start MongoDB (if using local installation)
1. Open Command Prompt as Administrator
2. Type: `net start MongoDB`
3. Press Enter
4. You should see "The MongoDB service was started successfully"

### 4.2 Start the Application
1. Go back to your project folder in Command Prompt
2. Make sure you're in the main folder (not in server/ or client/)
3. Run this command:
   ```
   npm run dev
   ```
4. You should see messages like:
   ```
   Server running on port 5000
   MongoDB connected successfully
   Angular Live Development Server is listening on localhost:4200
   ```

### 4.3 Access Your Website
1. Open your web browser (Chrome, Firefox, etc.)
2. Go to: **http://localhost:4200**
3. You should see the IT Training Institute website!

---

## 🎯 STEP 5: TEST THE WEBSITE

### 5.1 Test Basic Features
1. **Homepage**: Should load with course listings
2. **Navigation**: Click through different pages
3. **Certificate Verification**: Go to http://localhost:4200/verify-certificate
4. **Registration**: Try creating a new student account

### 5.2 Create Admin Account
1. Go to: http://localhost:4200/register
2. Fill in the form:
   - Name: Admin User
   - Email: admin@training.com
   - Phone: 1234567890
   - Password: admin123
3. Click Register
4. This creates your admin account

---

## 🔧 COMMON PROBLEMS & SOLUTIONS

### Problem: "Port 4200 is already in use"
**Solution:**
1. Close all Command Prompt windows
2. Open Task Manager (Ctrl+Shift+Esc)
3. Find "node.exe" processes and end them
4. Try `npm run dev` again

### Problem: "MongoDB connection failed"
**Solution:**
1. Make sure MongoDB is running: `net start MongoDB`
2. Check if your .env file has the correct database URL
3. If using Atlas, make sure your IP is whitelisted in MongoDB Atlas

### Problem: "npm command not found"
**Solution:**
1. Restart your computer after installing Node.js
2. Try the command again
3. Make sure Node.js was installed properly

### Problem: "Permission denied"
**Solution:**
1. Run Command Prompt as Administrator
2. Navigate to your project folder again
3. Try the commands again

---

## 🎨 HOW TO MAKE CHANGES

### Changing Website Content:
1. **Homepage Text**: Edit `client/src/app/pages/public/home/home.component.html`
2. **Styling**: Edit `client/src/styles.scss`
3. **Colors**: Edit `client/tailwind.config.js`
4. **Company Info**: Edit `client/src/app/components/layout/footer/footer.component.ts`

### Adding New Pages:
1. Create new component files in `client/src/app/pages/`
2. Update `client/src/app/app-routing.module.ts`
3. Update `client/src/app/app.module.ts`

### Database Changes:
1. Edit models in `server/models/`
2. Update routes in `server/routes/`
3. Restart the server

---

## 📱 HOW TO ACCESS DIFFERENT PARTS

### Website (Frontend): http://localhost:4200
- Homepage: http://localhost:4200
- Courses: http://localhost:4200/courses
- Certificate Verify: http://localhost:4200/verify-certificate
- Admin Login: http://localhost:4200/login

### API (Backend): http://localhost:5000
- Health Check: http://localhost:5000/api/health
- API Documentation: Check the README.md file

---

## 🔄 DAILY USAGE

### To Start the Website Each Day:
1. Open Command Prompt
2. Go to your project folder: `cd Desktop\ITTraining`
3. Start MongoDB: `net start MongoDB`
4. Start application: `npm run dev`
5. Open browser: http://localhost:4200

### To Stop the Website:
1. Go to Command Prompt where it's running
2. Press **Ctrl + C**
3. Stop MongoDB: `net stop MongoDB`

---

## 🆘 GETTING HELP

### If Something Goes Wrong:
1. **Read the error message** carefully
2. **Check this guide** for similar problems
3. **Restart everything**: Close all, restart computer, try again
4. **Check file paths**: Make sure you're in the right folder

### Useful Commands:
- `node --version` - Check Node.js installation
- `mongod --version` - Check MongoDB installation
- `npm --version` - Check npm installation
- `dir` - List files in current folder
- `cd foldername` - Go to folder
- `cd ..` - Go back one folder

---

## 🎉 SUCCESS!

If you can see the website at http://localhost:4200, congratulations! 
You have successfully set up the IT Training Institute website.

### Next Steps:
1. Explore all the features
2. Try creating student accounts
3. Test the certificate verification
4. Make your custom changes to the design and content

### Remember:
- The website runs only when your computer is on and the server is running
- Keep your Command Prompt open while using the website
- Save your changes before restarting the server

**Happy Coding! 🚀**
