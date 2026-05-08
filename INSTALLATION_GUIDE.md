# 🚀 Installation Guide

## Step-by-Step Setup Instructions

### 1️⃣ Prerequisites

Before starting, make sure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)
- A code editor (VS Code recommended)

---

### 2️⃣ Install MongoDB

**Windows:**
1. Download MongoDB Community Server
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Windows Service
5. MongoDB will start automatically

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

---

### 3️⃣ Clone/Download the Project

```bash
# If using Git
git clone <your-repository-url>
cd bookstore-project

# OR download ZIP and extract
```

---

### 4️⃣ Install Dependencies

```bash
npm install
```

This will install:
- express
- mongoose
- ejs
- multer
- nodemon

**Expected output:**
```
added 124 packages in 8s
```

---

### 5️⃣ Verify MongoDB is Running

```bash
# Check if MongoDB is running
mongo --version

# Or try connecting
mongosh
```

If MongoDB is running, you should see the version number or connection prompt.

---

### 6️⃣ Start the Application

**Option 1: Development Mode (Recommended)**
```bash
npm run dev
```
- Uses nodemon
- Auto-restarts on file changes
- Best for development

**Option 2: Production Mode**
```bash
npm start
```
- Regular node execution
- No auto-restart

**Expected output:**
```
🚀 Server running on http://localhost:3000
✅ MongoDB Connected
```

---

### 7️⃣ Access the Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the Book Store Management System home page!

---

## 🎯 Testing the Features

### Test 1: Add a Book
1. Click "➕ Add New Book"
2. Fill in all fields:
   - Title: Rich Dad Poor Dad
   - Author: Robert Kiyosaki
   - Category: Finance
   - Price: 499
   - Quantity: 10
   - Description: A personal finance book...
   - Upload a book cover image
3. Click "✅ Add Book"
4. Verify book appears on home page

### Test 2: View Books
- Home page should display all books
- Check total books count
- Verify images are displayed

### Test 3: Edit Book
1. Click "✏️ Edit" on any book
2. Change the price to 599
3. Click "💾 Update Book"
4. Verify changes are saved

### Test 4: Delete Book
1. Click "🗑️ Delete" on any book
2. Confirm deletion
3. Verify book is removed

---

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

---

### Issue 2: Port 3000 Already in Use
```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
lsof -ti:3000 | xargs kill

# Or change port in app.js
const PORT = 3001;
```

---

### Issue 3: Cannot Find Module
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

### Issue 4: Uploads Folder Not Found
```
Error: ENOENT: no such file or directory, open 'public/uploads/'
```

**Solution:**
```bash
# Create uploads folder manually
mkdir -p public/uploads
```

---

### Issue 5: Image Not Displaying
**Check:**
- Image was uploaded successfully
- Path in database is correct
- `public` folder is served as static
- Browser cache (try hard refresh: Ctrl+F5)

---

## 📁 Folder Structure Verification

Make sure you have this structure:
```
bookstore-project/
├── models/
│   └── Book.js
├── views/
│   ├── index.ejs
│   ├── add-book.ejs
│   └── edit-book.ejs
├── controllers/
│   └── bookController.js
├── routes/
│   └── bookRoutes.js
├── public/
│   └── uploads/
├── app.js
├── package.json
└── README.md
```

---

## ✅ Verification Checklist

After installation, verify:

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] MongoDB connection successful
- [ ] Add book form loads
- [ ] Can upload images
- [ ] Books display on home page
- [ ] Edit functionality works
- [ ] Delete functionality works

---

## 🆘 Still Having Issues?

1. Check MongoDB is running: `mongosh`
2. Check Node.js version: `node --version` (should be v14+)
3. Check npm version: `npm --version`
4. Clear npm cache: `npm cache clean --force`
5. Reinstall dependencies: `npm install`
6. Check file permissions
7. Review error messages carefully

---

## 🎉 Success!

If everything is working:
- ✅ Server is running
- ✅ MongoDB connected
- ✅ Can add/view/edit/delete books
- ✅ Images upload successfully

**You're ready to use the Book Store Management System!**

---

## 📝 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Stop server
Ctrl + C

# Clear console
clear (Linux/Mac) or cls (Windows)
```

---

**Need Help?** Check the main README.md or contact your instructor.
