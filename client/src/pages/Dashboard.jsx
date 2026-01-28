import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Star, Trash2, Edit3, BookOpen, Clock, CheckCircle, Search, X } from 'lucide-react';

const Dashboard = () => {
    const [books, setBooks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingNotes, setEditingNotes] = useState(null); // ID of book being edited
    const [tempNotes, setTempNotes] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const res = await api.get('/books');
            setBooks(res.data);
        } catch (err) {
            setError('Could not fetch books. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const deleteBook = async (id) => {
        if (!window.confirm('Are you sure you want to remove this book?')) return;
        try {
            await api.delete(`/books/${id}`);
            setBooks(books.filter(book => book._id !== id));
        } catch (err) {
            alert('Failed to delete book');
        }
    };

    const updateRating = async (id, newRating) => {
        try {
            const res = await api.put(`/books/${id}`, { rating: newRating });
            setBooks(books.map(book => book._id === id ? res.data : book));
        } catch (err) {
            alert('Failed to update rating');
        }
    };

    const startEditingNotes = (book) => {
        setEditingNotes(book._id);
        setTempNotes(book.notes || '');
    };

    const saveNotes = async (id) => {
        try {
            const res = await api.put(`/books/${id}`, { notes: tempNotes });
            setBooks(books.map(book => book._id === id ? res.data : book));
            setEditingNotes(null);
        } catch (err) {
            alert('Failed to save notes');
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Reading': return <BookOpen size={16} className="status-icon reading" />;
            case 'Read': return <CheckCircle size={16} className="status-icon read" />;
            default: return <Clock size={16} className="status-icon want" />;
        }
    };

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="loading-container"><div className="loader"></div></div>;

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div className="header-info">
                    <h1>My Bookshelf</h1>
                    <p>You have {books.length} books in your collection</p>
                </div>
                <div className="search-bar">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && <X size={18} className="clear-search" onClick={() => setSearchTerm('')} />}
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {books.length === 0 ? (
                <div className="empty-state">
                    <BookOpen size={64} />
                    <h2>Your shelf is empty</h2>
                    <p>Start by adding some books you've read or want to read!</p>
                </div>
            ) : filteredBooks.length === 0 ? (
                <div className="empty-state">
                    <Search size={64} />
                    <h2>No books found</h2>
                    <p>Try a different search term.</p>
                </div>
            ) : (
                <div className="books-grid">
                    {filteredBooks.map(book => (
                        <div key={book._id} className="book-card">
                            <div className="book-cover-placeholder">
                                {book.coverUrl ? (
                                    <img src={book.coverUrl} alt={book.title} />
                                ) : (
                                    <BookOpen size={48} />
                                )}
                            </div>
                            <div className="book-info">
                                <div className="book-status">
                                    {getStatusIcon(book.status)}
                                    <span>{book.status}</span>
                                </div>
                                <h3 className="truncate" title={book.title}>{book.title}</h3>
                                <p className="author truncate" title={book.author}>by {book.author}</p>

                                <div className="rating">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star
                                            key={star}
                                            size={18}
                                            className={star <= book.rating ? "star-filled" : "star-empty"}
                                            onClick={() => updateRating(book._id, star)}
                                        />
                                    ))}
                                </div>

                                <div className="book-notes-container">
                                    {editingNotes === book._id ? (
                                        <div className="notes-edit">
                                            <textarea
                                                value={tempNotes}
                                                onChange={(e) => setTempNotes(e.target.value)}
                                                autoFocus
                                            />
                                            <div className="notes-actions">
                                                <button onClick={() => setEditingNotes(null)} className="btn-text">Cancel</button>
                                                <button onClick={() => saveNotes(book._id)} className="btn-small">Save</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="book-notes" onClick={() => startEditingNotes(book)}>
                                            <p>{book.notes || 'Click to add notes...'}</p>
                                            <Edit3 size={14} className="edit-hint" />
                                        </div>
                                    )}
                                </div>

                                <div className="book-actions">
                                    <button onClick={() => deleteBook(book._id)} className="btn-icon delete">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
