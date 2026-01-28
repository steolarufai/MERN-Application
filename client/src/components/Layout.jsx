import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Book, LogOut, PlusCircle, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="navbar-brand">
                    <Book className="brand-icon" />
                    <span>Digital Bookshelf</span>
                </Link>
                <div className="navbar-links">
                    {isAuthenticated ? (
                        <>
                            <Link to="/" className="nav-link">
                                <LayoutDashboard size={20} />
                                <span>Dashboard</span>
                            </Link>
                            <Link to="/add-book" className="nav-link">
                                <PlusCircle size={20} />
                                <span>Add Book</span>
                            </Link>
                            <button onClick={onLogout} className="btn-logout">
                                <LogOut size={20} />
                            </button>
                            <div className="user-badge">
                                {user?.username?.charAt(0).toUpperCase()}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

const Layout = () => {
    return (
        <div className="app-layout">
            <Navbar />
            <main className="container main-content">
                <Outlet />
            </main>
            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 Digital Bookshelf. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
