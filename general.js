const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 10: Get the book list available in the shop using Promises
public_users.get('/', async function (req, res) {
  try {
    const getBooks = () => {
      return new Promise((resolve) => {
        resolve(books);
      });
    };
    const bookList = await getBooks();
    res.send(JSON.stringify(bookList, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error retrieving books" });
  }
});

// Task 11: Get book details based on ISBN using Promises
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const getBookByISBN = new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject({ status: 404, message: "Book not found" });
    }
  });

  getBookByISBN
    .then((book) => res.send(JSON.stringify(book, null, 4)))
    .catch((err) => res.status(err.status).json({ message: err.message }));
});

// Task 12: Get book details based on author using Promises
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const getByAuthor = () => {
      return new Promise((resolve) => {
        let filteredBooks = Object.values(books).filter(b => b.author === author);
        resolve(filteredBooks);
      });
    };
    const booksByAuthor = await getByAuthor();
    res.send(JSON.stringify({ booksbyauthor: booksByAuthor }, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error retrieving books by author" });
  }
});

// Task 13: Get book details based on title using Promises
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const getByTitle = () => {
      return new Promise((resolve) => {
        let filteredBooks = Object.values(books).filter(b => b.title === title);
        resolve(filteredBooks);
      });
    };
    const booksByTitle = await getByTitle();
    res.send(JSON.stringify({ booksbytitle: booksByTitle }, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error retrieving books by title" });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  res.send(JSON.stringify(books[isbn].reviews, null, 4));
});

module.exports.general = public_users;
