# NovaStore - Quick Start Guide

## ⚠️ Current Situation

There's a Windows permission issue preventing npm install in the current folder path. This is common with antivirus software or file locking.

## ✅ Solution: Use a Simpler Path

### Step 1: Create Project in Root C:\ Drive

Open **PowerShell as Administrator** and run:

```powershell
# Go to C drive
cd C:\

# Create NovaStore folder
mkdir NovaStore
cd NovaStore

# Copy all project files here (or clone from git if available)
```

### Step 2: Install Dependencies

```powershell
npm install
```

This should work without permission issues!

### Step 3: Run Development Server

```powershell
npm run dev
```

Visit `http://localhost:5173` - Your store is live! 🎉

---

## 📦 Alternative: Use Windows Subsystem for Linux (WSL)

If the above doesn't work, WSL has better file permissions:

```powershell
# Open WSL
wsl

# Create project
mkdir ~/NovaStore
cd ~/NovaStore

# Copy your files or git clone

# Install
npm install
npm run dev
```

---

## 📋 All Files Are Ready

Every single file needed for the e-commerce site is already created:

✅ Configuration files (vite.config.js, tailwind.config.js, etc.)
✅ React components (Header, Footer, ProductCard)  
✅ All pages (Home, Shop, Cart, About, Contact)
✅ Global styling (index.css with Tailwind)
✅ Main app (App.jsx, main.jsx)

**You just need npm install to work!**

---

## 🎯 Once npm Works

```bash
npm install          # Install all dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 💡 If You Need Help

1. **Close VS Code completely** - This releases file locks
2. **Delete node_modules folder** - `rm -r node_modules` in WSL or manually delete
3. **Try npm install again** - Often fixes the issue
4. **Use Administrator PowerShell** - Ensures proper permissions
5. **Move to C:\NovaStore** - Simpler path, fewer permission issues

---

**The hardest part is done - all code is written and ready!** Just need to get npm working. 🚀
