import React from 'react';
import './SearchBrand.css';

const SearchBrand: React.FC = () => {
    return (
        <div className="search-brand-wrapper">
            <div className="search-brand-container">
                {/* Left Side: Content */}
                <div className="search-brand-content">
                    <div className="search-brand-icon-wrapper">
                        <div className="search-brand-icon-inner">
                            <img src="/assets/search-brands-icon.svg" alt="Search Brands" style={{ width: 24, height: 24 }} />
                        </div>
                    </div>
                    <div className="search-brand-text-group">
                        <h2 className="search-brand-title">In your own words</h2>
                        <p className="search-brand-subtitle">Describe what you're looking for in natural language or upload an image of your space and we’ll find you the best match.</p>
                    </div>
                </div>

                {/* Right Side: Visual Asset Composition */}
                <div className="feature-visual-container">
                    <img src="/assets/search_brands_asset.png" alt="Search Brands" className="feature-visual-asset" />
                </div>
            </div>
        </div>
    );
};

export default SearchBrand;
