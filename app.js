require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

async function dbConnect() {
  try {
    await mongoose.connect(process.env.URL);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection error:", err);
  }
}
dbConnect();
const Author = require("./models/Author");
const Book = require("./models/Book");

// creat Port
const port = process.env.PORT || 3000;
// POST
app.post("/author", async (req, res) => {
  try {
    const {name} = req.body;
    if (!name) {
      return res.status(400).json({ message: "Error: Missed Data. All fields are required" });
    }
    const author = await Author.create({ name });
    console.log("Received user data:", author);

    res.status(201).json({
      message: "Author created successfully",
      data: author,
    });
  } catch (err) {
    console.log(err);
  }
});
app.post("/book", async (req, res) => {
  try {
    const {title, author} = req.body;
    if (!title || !author) {
      return res.status(400).json({ message: "Error: Missed Data. All fields are required" });
    }
    const book = await Book.create({ title, author });
    console.log("Received user data:", book);

    res.status(201).json({
      message: "Book created successfully",
      data: book,
    });
  } catch (err) {
    console.log(err);
  }
});
// GET
app.get("/book", async (req, res) => {
  const books = await Book.find().populate("author", "name");
  res.json({ success: true, count: books.length, data: books});
});



// Run the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});