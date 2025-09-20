import React from 'react';
import Fav from '../Fav/Fav';
import './Favs.css';

const Favs = () => {
    const auctions = [
        {
            id: 1,
            name: "Ferrari F8 Tributo",
            year: "2021",
            currentBid: "$285,000",
            timeLeft: "2d 14h 32m",
            image: "/public/assets/fr1.png"
        },
        {
            id: 2,
            name: "Lamborghini Huracán",
            year: "2022",
            currentBid: "$198,500",
            timeLeft: "1d 8h 15m",
            image: "/public/assets/fr4.png"
        },
        {
            id: 3,
            name: "McLaren 720S",
            year: "2020",
            currentBid: "$312,000",
            timeLeft: "3d 2h 45m",
            image: "/public/assets/fr2.png"
        },
        {
            id: 4,
            name: "Porsche 911 GT3",
            year: "2023",
            currentBid: "$165,000",
            timeLeft: "5d 12h 20m",
            image: "/public/assets/fr3.png"
        }
    ];

    return (
        <section id="auctions" className="featured-auctions">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Featured Auctions</h2>
                    <p className="section-subtitle">Bid on the world's most exclusive supercars</p>
                </div>
                
                <div className="auctions-grid">
                    {auctions.map((car) => (
                        <Fav key={car.id} car={car} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Favs;