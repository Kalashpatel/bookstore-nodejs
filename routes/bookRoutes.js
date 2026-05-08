const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const bookController = require('../controllers/bookController');

// Multer configuration
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'public/uploads/');
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Routes
router.get('/', bookController.getAllBooks);
router.get('/add', bookController.addBookForm);
router.post('/add', upload.single('image'), bookController.addBook);
router.get('/edit/:id', bookController.editBookForm);
router.post('/edit/:id', upload.single('image'), bookController.updateBook);
router.post('/delete/:id', bookController.deleteBook);

module.exports = router;
