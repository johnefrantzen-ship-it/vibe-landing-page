import React from 'react';
import './HeroImage.css';

const HeroImage: React.FC = () => {
    return (
        <div className="hero-img-container">
            <div className="hero-img-static-wrapper">
                <picture>
                    <source media="(max-width: 768px)" srcSet="/assets/hero_mobile.png" />
                    <source media="(max-width: 1024px)" srcSet="/assets/hero-image-tablet.png" />
                    <img
                        src="/assets/hero_static.png"
                        alt="Vibe App Interface and Furniture Brands"
                        className="hero-static-image"
                    />
                </picture>
            </div>
        </div>
    );
};

export default HeroImage;
