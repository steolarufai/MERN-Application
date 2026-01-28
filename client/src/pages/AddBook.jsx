import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { PlusCircle, Book, User, Star, FileText, Image } from 'lucide-react';

const AddBook = () => {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        rating: 0,
        notes: '',
        status: 'Want to Read',
        coverUrl: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const { title, author, rating, notes, status, coverUrl } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/books', formData);
            navigate('/');
        } catch (err) {
            setError('Failed to add book. Please check your information.');
            setLoading(false);
        }
    };

    return (
        <div className="form-page-container">
            <div className="form-card">
                <div className="form-header">
                    <PlusCircle size={48} className="form-icon" />
                    <h1>Add New Book</h1>
                    <p>Update your personal collection</p>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={onSubmit}>
                    <div className="form-row">
                        <div className="form-group flex-2">
                            <label><Book size={16} /> Book Title</label>
                            <input
                                type="text"
                                name="title"
                                value={title}
                                onChange={onChange}
                                placeholder="The Great Gatsby"
                                required
                            />
                        </div>
                        <div className="form-group flex-1">
                            <label><User size={16} /> Author</label>
                            <input
                                type="text"
                                name="author"
                                value={author}
                                onChange={onChange}
                                placeholder="F. Scott Fitzgerald"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group flex-1">
                            <label><Star size={16} /> Rating (1-5)</label>
                            <select name="rating" value={rating} onChange={onChange}>
                                <option value="0">Not Rated</option>
                                <option value="1">1 Star - Poor</option>
                                <option value="2">2 Stars - Fair</option>
                                <option value="3">3 Stars - Good</option>
                                <option value="4">4 Stars - Very Good</option>
                                <option value="5">5 Stars - Excellent</option>
                            </select>
                        </div>
                        <div className="form-group flex-1">
                            <label>Reading Status</label>
                            <select name="status" value={status} onChange={onChange}>
                                <option value="Want to Read">Want to Read</option>
                                <option value="Reading">Reading</option>
                                <option value="Read">Read</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label><Image size={16} /> Cover Image URL (Optional)</label>
                        <input
                            type="text"
                            name="coverUrl"
                            value={coverUrl}
                            onChange={onChange}
                            placeholder="https://example.com/cover.jpg"
                        />
                    </div>

                    <div className="form-group">
                        <label><FileText size={16} /> Personal Notes & Review</label>
                        <textarea
                            name="notes"
                            value={notes}
                            onChange={onChange}
                            rows="4"
                            placeholder="What did you think about this book?"
                        ></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={() => navigate('/')} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Adding...' : 'Add to Bookshelf'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
