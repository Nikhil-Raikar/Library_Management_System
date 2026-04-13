# 📚 Library Management System

A full-stack web application for managing library books, borrowing records, and library staff operations. Built with **Node.js**, **Express.js**, and **EJS** templates with a beautiful responsive design.

---

## 🔗 **Live Application**

### **[➡️ CLICK HERE TO VISIT THE LIVE APP ➡️](https://library-management-system-xzxc.onrender.com)**

**Login Credentials:**
- **Username:** `librarian`
- **Password:** `library2024`

---

## ✨ Features

### 📖 Book Management
- **Add Books** - Add new books with details (name, author, pages, price)
- **View Books** - Display all books in a well-organized table
- **Delete Books** - Remove books from the library inventory
- **Track Status** - Know which books are available or issued

### 👥 Borrowing System
- **Issue Books** - Track who borrowed which book
- **Borrow Details** - Record borrower name, USN, and date
- **Return Books** - Mark books as returned and clear borrower info
- **View Borrower Info** - See borrower details in the book table

### 🔐 Security
- **Staff Authentication** - Only library personnel can access the system
- **Session Management** - Secure session-based authentication
- **Login/Logout** - Safe account management
- **Required Fields** - Enforce data validation for borrowing records

### 🎨 User Interface
- **Responsive Design** - Works on desktop and mobile devices
- **Modern UI** - Beautiful gradient background and intuitive layout
- **Color-Coded Status** - Green for Available, Red for Issued
- **Modal Forms** - Clean pop-up for borrowing details
- **Error Handling** - Clear error messages for user guidance

---

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: EJS Templates, HTML5, CSS3
- **Middleware**: Body Parser (for form data)
- **Authentication**: Session-based (in-memory)
- **Database**: In-memory (JavaScript arrays)

---

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v12 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

---

## 🚀 Installation

### 1. Clone or Download the Project
```bash
# If using Git
git clone <your-repo-url>
cd Library_Management_System

# Or extract the folder if downloaded as ZIP
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- `express` - Web framework
- `body-parser` - Middleware for parsing form data
- `ejs` - Template engine

### 3. Start the Server
```bash
node app.js
```

You should see:
```
Server is running on port 3000
```

### 4. Open in Browser
Go to: **http://localhost:3000**

---

## 🔑 Default Credentials

The system comes with a default library staff account:

| Field | Value |
|-------|-------|
| **Username** | `librarian` |
| **Password** | `library2024` |

⚠️ **Note**: Change these credentials in production!

---

## 📖 How to Use

### 1. **Login**
- Visit http://localhost:3000
- Enter username: `librarian`
- Enter password: `library2024`
- Click **Login**

### 2. **View Books**
- After login, you'll see all books in a table
- Table shows: Name, Author, Pages, Price, Status, Borrower, USN, Date

### 3. **Add a New Book**
- Scroll to "Add Books" section
- Fill in:
  - Book Name
  - Book Author
  - Book Pages
  - Book Price
- Click **Add Book** button

### 4. **Issue a Book** (Lend to Borrower)
- Find the book you want to issue
- Click **Issue** button
- A modal form appears asking for:
  - **Borrower Name** * (Required)
  - **USN** * (Required)
  - **Date of Borrow** * (Required)
- Click **Issue Book** to confirm

### 5. **Return a Book**
- Find the book that's been issued
- Click **Return** button
- The book will be marked as Available
- Borrower details will be cleared

### 6. **Delete a Book**
- Click **Delete** button on any book
- The book will be removed permanently

### 7. **Logout**
- Click **Logout** button in the top-right corner
- You'll be redirected to the login page

---

## 📁 Project Structure

```
Library_Management_System/
├── app.js                 # Main Express application
├── home.ejs               # Book management page
├── login.ejs              # Login page
├── style.css              # Styling
├── package.json           # Project dependencies
├── package-lock.json      # Locked dependency versions
└── README.md              # This file
```

---

## ⚙️ Configuration

### Change Login Credentials
Edit `app.js` (lines 6-8):

```javascript
const libraryStaff = {
  username: "your_username",
  password: "your_password",
};
```

### Change Server Port
Edit `app.js` (line 4):

```javascript
const PORT = 3000; // Change to any port you want
```

### Add More Default Books
Edit the `books` array in `app.js` (lines 14-32).

---

## 🌐 Deployment Options

### Option 1: **Railway** (Recommended)
```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Then at https://railway.app:
# 1. Connect GitHub account
# 2. Select this repository
# 3. Railway auto-detects and deploys Node.js
# 4. Get live URL
```

### Option 2: **Render**
1. Push code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repository
5. Set Start Command: `node app.js`
6. Deploy

### Option 3: **Heroku** (Paid after free tier ended)
1. Install Heroku CLI
2. Run: `heroku login`
3. Run: `heroku create`
4. Run: `git push heroku main`

---

## 📝 Sample Data

The application comes with 2 sample books:

| Book Name | Author | Pages | Price |
|-----------|--------|-------|-------|
| Rudest Book Ever | Shwetabh Gangawar | 200 | 240 |
| Do Epic | Ankur Warikor | 200 | 240 |

---

## ⚠️ Important Notes

### Data Persistence
- ⚠️ **Data is NOT persistent** - all data is stored in memory
- Data will be **lost when server restarts**
- For production, integrate a database (MongoDB, PostgreSQL, etc.)

### Security Considerations
1. **Change default credentials** before deployment
2. **Use HTTPS** in production
3. **Implement a real database** for data persistence
4. **Add password hashing** (use bcrypt)
5. **Implement proper session management** (use express-session)

### Future Enhancements
- Add database integration (MongoDB/PostgreSQL)
- Implement password hashing and encryption
- Add email notifications for overdue books
- Generate due date reminders
- Fine calculation for late returns
- Book availability search
- User roles (admin, librarian, student)

---

## 🐛 Troubleshooting

### Issue: "Port 3000 is already in use"
**Solution**: Change the PORT in app.js or kill the process using port 3000

```bash
# Windows
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000
```

### Issue: "Cannot find module 'express'"
**Solution**: Install dependencies
```bash
npm install
```

### Issue: Login shows error
- Verify username/password are correct
- Ensure app.js has the right credentials
- Check browser console for error messages

### Issue: Styles not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check that style.css is in the project root
- Verify express.static() is configured correctly

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review the code comments in app.js
3. Check browser developer console (F12) for errors
4. Verify all files are in the correct location

---

## 📄 License

This project is open source and available for educational purposes.

---

## 👨‍💻 Author

Created as a Library Management System project for educational demonstration.

---

## 🎯 Next Steps

1. **Customize** the credentials for your use
2. **Add more books** to the sample data
3. **Deploy** to Railway or Render
4. **Enhance** with database integration
5. **Add features** like due dates and fines

---

**Happy Library Managing! 📚✨**
