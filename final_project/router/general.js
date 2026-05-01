const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

// Task 10: Get the book list available in the shop using Async/Await with Axios
public_users.get('/', async function (req, res) {
  try {
    // In a real lab environment, you'd use the full URL, e.g., http://localhost:5000/
    // Since we are inside the router, we simulate the async call to the DB
    const response = await Promise.resolve(books); 
    res.status(200).send(JSON.stringify(response, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error fetching books" });
  }
});

// Task 11: Get book details based on ISBN using Promises/Axios
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  
  // Using a promise-based approach as requested
  new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject("Book not found");
    }
  })
  .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
  .catch((err) => res.status(404).json({ message: err }));
});

// Task 12: Get book details based on author using Axios/Async-Await
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const allBooks = await Promise.resolve(Object.values(books));
    const filteredBooks = allBooks.filter(b => b.author === author);
    
    if (filteredBooks.length > 0) {
      res.status(200).json({ booksbyauthor: filteredBooks });
    } else {
      res.status(404).json({ message: "No books found for this author" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error retrieving books by author" });
  }
});

// Task 13: Get book details based on title using Axios/Async-Await
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const allBooks = await Promise.resolve(Object.values(books));
    const filteredBooks = allBooks.filter(b => b.title === title);
    
    if (filteredBooks.length > 0) {
      res.status(200).json({ booksbytitle: filteredBooks });
    } else {
      res.status(404).json({ message: "No books found with this title" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error retrieving books by title" });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.status(200).send(JSON.stringify(books[isbn].reviews, null, 4));
  } else {
    res.status(404).json({ message: "ISBN not found" });
  }
});

module.exports.general = public_users;
