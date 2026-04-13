const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

// Library staff credentials (simple authentication)
const libraryStaff = {
  username: "librarian",
  password: "library2024",
};

// Session storage (simple in-memory)
let activeSessions = {};

//sample book data
let books = [
  {
    bookName: "Rudest Book Ever",
    bookAuthor: "Shwetabh Gangawar",
    bookPages: 200,
    bookPrice: 240,
    bookState: "Available",
    borrowedDate: "",
    borrowerName: "",
    usn: "",
  },
  {
    bookName: "Do Epic",
    bookAuthor: "Ankur Warikor",
    bookPages: 200,
    bookPrice: 240,
    bookState: "Available",
    borrowedDate: "",
    borrowerName: "",
    usn: "",
  },
];

//middleware
app.set("view engine", "ejs");
app.set("views", "./");
app.use(express.static("./"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware to check authentication
const authMiddleware = (req, res, next) => {
  const sessionId = req.body.sessionId || req.query.sessionId;
  if (!sessionId || !activeSessions[sessionId]) {
    return res.redirect("/login?message=Please log in first");
  }
  next();
};

// Login route (GET - show login page)
app.get("/login", (req, res) => {
  res.render("login", { message: req.query.message || "" });
});

// Login route (POST - authenticate)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === libraryStaff.username &&
    password === libraryStaff.password
  ) {
    // Create session
    const sessionId =
      "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
    activeSessions[sessionId] = {
      username: username,
      loginTime: new Date(),
    };
    res.render("home", { data: books, sessionId: sessionId, error: "" });
  } else {
    res.render("login", { message: "Invalid username or password!" });
  }
});

// Logout route
app.get("/logout", (req, res) => {
  const sessionId = req.query.sessionId;
  if (sessionId) {
    delete activeSessions[sessionId];
  }
  res.redirect("/login");
});

//home route
app.get("/", (req, res) => {
  res.redirect("/login");
});

//add book route
app.post("/add-book", (req, res) => {
  const sessionId = req.body.sessionId;
  if (!sessionId || !activeSessions[sessionId]) {
    return res.redirect("/login?message=Session expired");
  }

  const newBook = {
    bookName: req.body.bookName,
    bookAuthor: req.body.bookAuthor,
    bookPages: req.body.bookPages,
    bookPrice: req.body.bookPrice,
    bookState: "Available",
    borrowedDate: "",
    borrowerName: "",
    usn: "",
  };
  books.push(newBook);
  res.render("home", { data: books, sessionId: sessionId, error: "" });
});

//issue book route
app.post("/issue-book", (req, res) => {
  const sessionId = req.body.sessionId;
  const requestedBookName = req.body.bookName;
  const borrowedDate = req.body.borrowedDate;
  const borrowerName = req.body.borrowerName;
  const usn = req.body.usn;

  // Validate required fields
  if (!requestedBookName || !borrowerName || !usn || !borrowedDate) {
    return res.render("home", {
      data: books,
      sessionId: sessionId,
      error: "USN, Borrower Name, and Date are required!",
    });
  }

  if (!sessionId || !activeSessions[sessionId]) {
    return res.redirect("/login?message=Session expired");
  }

  books.forEach((book) => {
    if (book.bookName === requestedBookName) {
      book.bookState = "Issued";
      book.borrowedDate = borrowedDate;
      book.borrowerName = borrowerName;
      book.usn = usn;
    }
  });
  res.render("home", { data: books, sessionId: sessionId, error: "" });
});
app.post("/return", (req, res) => {
  const sessionId = req.body.sessionId;
  if (!sessionId || !activeSessions[sessionId]) {
    return res.redirect("/login?message=Session expired");
  }

  const requestedBookName = req.body.bookName;
  books.forEach((book) => {
    if (book.bookName === requestedBookName) {
      book.bookState = "Available";
      book.borrowedDate = "";
      book.borrowerName = "";
      book.usn = "";
    }
  });
  res.render("home", { data: books, sessionId: sessionId, error: "" });
});
app.post("/delete", (req, res) => {
  const sessionId = req.body.sessionId;
  if (!sessionId || !activeSessions[sessionId]) {
    return res.redirect("/login?message=Session expired");
  }

  const requestedBookName = req.body.bookName;
  books = books.filter((book) => book.bookName !== requestedBookName);
  res.render("home", { data: books, sessionId: sessionId, error: "" });
});

//start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
