const Book = require('../models/Book');
const fs = require('fs');
const path = require('path');

// Get all books
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();
        const totalBooks = books.length;
        res.render('index', { books, totalBooks });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching books');
    }
};

// Show add book form
exports.addBookForm = (req, res) => {
    res.render('add-book');
};

// Add new book
exports.addBook = async (req, res) => {
    try {
        const { title, author, category, price, quantity, description } = req.body;
        const image = '/uploads/' + req.file.filename;

        const newBook = new Book({
            title,
            author,
            category,
            price,
            quantity,
            description,
            image
        });

        await newBook.save();
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error adding book');
    }
};

// Show edit form
exports.editBookForm = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.render('edit-book', { book });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error loading book');
    }
};

// Update book
exports.updateBook = async (req, res) => {
    try {
        const { title, author, category, price, quantity, description } = req.body;
        const updateData = { title, author, category, price, quantity, description };

        if (req.file) {
            // Delete old image
            const book = await Book.findById(req.params.id);
            const oldImagePath = path.join(__dirname, '..', 'public', book.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
            updateData.image = '/uploads/' + req.file.filename;
        }

        await Book.findByIdAndUpdate(req.params.id, updateData);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating book');
    }
};

// Delete book
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        
        // Delete image file
        const imagePath = path.join(__dirname, '..', 'public', book.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await Book.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting book');
    }
};
