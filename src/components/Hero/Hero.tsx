import React from 'react';
import './Hero.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';

const Hero: React.FC = () => {
    return (
        <div className="hero-container">
            <div className="hero-inner">
                <div className="hero-text-group">
                    <h1 className="hero-title">
                        Vibe makes it easy to shop big and bulky furnitures online
                    </h1>
                    <h2 className="hero-subtitle">
                        Search all your favourite brands and products in one place
                    </h2>
                </div>

                <div className="hero-action-group" style={{ marginTop: 32 }}>
                    <WaitlistForm />
                </div>
            </div>
        </div>
    );
};

export default Hero;
