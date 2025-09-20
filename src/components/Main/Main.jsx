import React from 'react';
import Banner from '../Banner/Banner';
import Favs from '../Favs/Favs';
import './Main.css';

const Main = () => {
    return (
        <main className="main-content">
            {/* Hero Section */}
            <Banner />
            
            {/* Featured Auctions */}
            <Favs />
        </main>
    );
};

export default Main;