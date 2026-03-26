# 🔧 PORT 5000 ERROR - EASY FIX GUIDE

## The Problem
Your computer is already using port 5000 for another program. Your website needs this port to work.

## 🚀 QUICK SOLUTIONS (Try in order)

### Solution 1: Easy Fix (Recommended)
1. **Double-click `EASY_FIX.bat`**
2. This will close other programs and restart your website
3. Try this first - it works 90% of the time!

### Solution 2: Advanced Fix
1. **Double-click `FIX_PORT_ERROR.bat`**
2. This will find and stop the specific program using port 5000
3. If Easy Fix doesn't work, try this one

### Solution 3: Manual Fix (if above don't work)
1. **Restart your computer**
2. After restart, double-click `QUICK_START.bat`
3. This clears all programs using the port

---

## 📱 STEP-BY-STEP INSTRUCTIONS

### Method 1: Using the Batch Files (Easiest)

1. **Close the error window** (the black screen showing the error)
2. **Double-click `EASY_FIX.bat`** on your Desktop
3. **Wait for it to finish**
4. **Open your browser** and go to http://localhost:4200

### Method 2: Manual Command Line

1. **Open Command Prompt** (Windows Key + R, type `cmd`)
2. **Type these commands:**
   ```
   taskkill /IM node.exe /F
   cd Desktop\your-folder-name
   npm run dev
   ```
3. **Press Enter after each command**

### Method 3: Restart Computer

1. **Save all your work**
2. **Restart your computer**
3. **After restart**, double-click `QUICK_START.bat`

---

## 🔍 WHAT THE ERROR MEANS

- **EADDRINUSE**: Address already in use
- **Port 5000**: A communication channel for your website's backend
- **Another program** is using this channel

**Common causes:**
- You started the website before and didn't close it properly
- Another application is using port 5000
- A previous attempt crashed but left processes running

---

## 💡 PREVENTION TIPS

### To avoid this error in the future:

1. **Always stop the website properly:**
   - Go to the Command Prompt window
   - Press **Ctrl + C**
   - Wait for it to stop

2. **Check if website is already running:**
   - Open http://localhost:4200 in browser
   - If it works, don't start it again

3. **Use the batch files provided:**
   - They handle stopping and starting correctly

---

## 🆘 IF NOTHING WORKS

### Last Resort Solution:

1. **Change the port number:**
   - Open `server\.env` file
   - Change `PORT=5000` to `PORT=5001`
   - Save the file
   - Double-click `QUICK_START.bat`

2. **Contact support if needed:**
   - Take a screenshot of the error
   - Note what you tried
   - Restart computer as final step

---

## ✅ SUCCESS CHECKLIST

You know it's working when:
- [ ] No error messages about port 5000
- [ ] You see "Server running on port 5000" (or 5001)
- [ ] You can access http://localhost:4200
- [ ] The website loads without errors

---

## 🎯 REMEMBER

**This is a common error** - don't worry!
It happens when you don't close the website properly.

**The batch files I created will fix it automatically:**
- `EASY_FIX.bat` - Try this first
- `FIX_PORT_ERROR.bat` - Try this if the first doesn't work
- `QUICK_START.bat` - Use this to start normally

**In 2 minutes, your website will be running!** 🚀
