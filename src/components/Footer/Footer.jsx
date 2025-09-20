import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <img src="/assets/logo.svg" alt="RevX Logo" className="footer-logo-img" />
                        </div>
                        <p className="footer-description">
                            Where speed meets legacy. The world's premier supercar auction platform.
                        </p>
                    </div>
                    
                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-list">
                            <li><a href="#auctions" className="footer-link">Browse Auctions</a></li>
                            <li><a href="#sell" className="footer-link">Sell Your Car</a></li>
                            <li><a href="#how-it-works" className="footer-link">How It Works</a></li>
                            <li><a href="#about" className="footer-link">About Us</a></li>
                        </ul>
                    </div>
                    
                    {/* Support */}
                    <div className="footer-links">
                        <h4 className="footer-heading">Support</h4>
                        <ul className="footer-list">
                            <li><a href="#faq" className="footer-link">FAQ</a></li>
                            <li><a href="#contact" className="footer-link">Contact</a></li>
                            <li><a href="#chat" className="footer-link">Live Chat</a></li>
                            <li><a href="#help" className="footer-link">Help Center</a></li>
                        </ul>
                    </div>
                    
                    {/* Legal */}
                    <div className="footer-links">
                        <h4 className="footer-heading">Legal</h4>
                        <ul className="footer-list">
                            <li><a href="#terms" className="footer-link">Terms of Service</a></li>
                            <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
                            <li><a href="#security" className="footer-link">Security</a></li>
                            <li><a href="#cookies" className="footer-link">Cookies</a></li>
                        </ul>
                    </div>
                </div>
                
                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="footer-bottom-content">
                        <p className="copyright">© 2025 RevX. All rights reserved.</p>
                        <div className="social-links">
                            <a href="#facebook" className="social-link">Facebook</a>
                            <a href="#twitter" className="social-link">Twitter</a>
                            <a href="#instagram" className="social-link">Instagram</a>
                            <a href="#youtube" className="social-link">YouTube</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;