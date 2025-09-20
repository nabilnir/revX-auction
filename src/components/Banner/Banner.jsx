import React from 'react';
import './Banner.css';

const Banner = () => {
    return (
        <section className="hero-banner">
            {/* Background Video */}
            <video 
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="/Videos/banner.mp4" type="video/mp4" />
                {/* Fallback image if video doesn't load */}
                <img 
                    src="/assets/fr1.png" 
                    alt="Luxury Supercar Background" 
                    className="hero-fallback-img"
                />
            </video>
            
            <div className="hero-overlay"></div>
            
            {/* Hero Content */}
            <div className="hero-content">
                <h1 className="hero-title">
                    Where <span className="hero-accent"><i>Speed</i></span><br />
                     <span id='meet'>Meets</span> <span className="hero-accent"><i>Legacy</i></span>
                </h1>
                <p className="hero-description">
                    Discover the world's most exclusive supercars at auction. From Ferrari to Bugatti, find your dream machine.
                </p>
                <div className="hero-buttons">
                    <button className="btn-primary">
                        Browse Auctions
                    </button>
                    <button className="btn-secondary">
                        Register to Bid
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Banner;