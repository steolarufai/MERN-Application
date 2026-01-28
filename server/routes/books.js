const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Book = require('../models/Book');

// @route   GET api/books
// @desc    Get all users books
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const books = await Book.find({ user: req.user.id }).sort({ date: -1 });
        res.json(books);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/books
// @desc    Add new book
// @access  Private
router.post('/', auth, async (req, res) => {
    const { title, author, rating, notes, status, coverUrl } = req.body;

    try {
        const newBook = new Book({
            title,
            author,
            rating,
            notes,
            status,
            coverUrl,
            user: req.user.id
        });

        const book = await newBook.save();
        res.json(book);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/books/:id
// @desc    Update book
// @access  Private
router.put('/:id', auth, async (req, res) => {
    const { title, author, rating, notes, status, coverUrl } = req.body;

    // Build book object
    const bookFields = {};
    if (title) bookFields.title = title;
    if (author) bookFields.author = author;
    if (rating) bookFields.rating = rating;
    if (notes) bookFields.notes = notes;
    if (status) bookFields.status = status;
    if (coverUrl) bookFields.coverUrl = coverUrl;

    try {
        let book = await Book.findById(req.params.id);

        if (!book) return res.status(404).json({ msg: 'Book not found' });

        // Make sure user owns book
        if (book.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        book = await Book.findByIdAndUpdate(
            req.params.id,
            { $set: bookFields },
            { new: true }
        );

        res.json(book);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/books/:id
// @desc    Delete book
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        let book = await Book.findById(req.params.id);

        if (!book) return res.status(404).json({ msg: 'Book not found' });

        // Make sure user owns book
        if (book.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        await Book.findByIdAndDelete(req.params.id);

        res.json({ msg: 'Book removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
