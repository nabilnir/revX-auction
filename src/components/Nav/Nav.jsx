import React from 'react';
import { Search, Heart, User } from 'lucide-react';
import './Nav.css';

const Nav = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                {/* Logo */}
                <div className="nav-logo">
                    <img src="/assets/logo.svg" alt="RevX Logo" className="logo-img" />
                </div>

                {/* Navigation Menu */}
                <div className="nav-menu">
                    <ul className="nav-list">
                        <li><a href="#auctions" className="nav-link">Sell Your Car</a></li>
                        <li><a href="#how-it-works" className="nav-link">How It Works</a></li>
                        <li><a href="#about" className="nav-link">About</a></li>
                        <li><a href="#insights" className="nav-link">Insights</a></li>
                        <li><a href="#contact" className="nav-link">Contact</a></li>
                    </ul>
                </div>

                {/* Right Side Actions */}
                <div className="nav-actions">
                    <button className="nav-icon-btn">
                        <Search size={20} />
                    </button>
                    <button className="nav-icon-btn">
                        <Heart size={20} />
                    </button>
                    <button className="nav-icon-btn">
                        <User size={20} />
                    </button>
                    <button className="start-bidding-btn">
                        Start Bidding
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Nav;