import React from 'react';
import { Clock, Gavel } from 'lucide-react';
import './Fav.css';

const Fav = ({ car }) => {
    return (
        <div className="auction-card">
            <div className="card-image-container">
                <img 
                    src={car.image} 
                    alt={car.name}
                    className="card-image"
                />
                <div className="live-badge">
                    LIVE
                </div>
            </div>
            
            <div className="card-content">
                <h3 className="car-name">{car.name}</h3>
                <p className="car-year">{car.year}</p>
                
                <div className="bid-info">
                    <div className="current-bid">
                        <p className="bid-label">Current Bid</p>
                        <p className="bid-amount">{car.currentBid}</p>
                    </div>
                    <div className="time-left">
                        <p className="time-label">
                            <Clock size={16} />
                            Time Left
                        </p>
                        <p className="time-amount">{car.timeLeft}</p>
                    </div>
                </div>
                
                <button className="place-bid-btn">
                    <Gavel size={18} />
                    Place Bid
                </button>
            </div>
        </div>
    );
};

export default Fav;