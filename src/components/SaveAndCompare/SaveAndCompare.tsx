import React from 'react';
import './SaveAndCompare.css';

const SaveAndCompare: React.FC = () => {
    return (
        <div className="save-compare-wrapper">
            <div className="save-compare-container">
                {/* Left Side: Content */}
                <div className="save-compare-content">
                    <div className="save-compare-icon-wrapper">
                        <div className="save-compare-icon-inner">
                            <img src="/assets/save-and-compare-icon.svg" alt="Save and Compare Icon" style={{ width: 24, height: 24 }} />
                        </div>
                    </div>
                    <div className="save-compare-text-group">
                        <h2 className="save-compare-title">Save and compare</h2>
                        <p className="save-compare-subtitle">Use natural language or upload an image of your space and we’ll find you the best match.</p>
                    </div>
                </div>

                {/* Right Side: Visual Asset Composition (Scattered Cards) */}
                <div className="feature-visual-container">
                    <img src="/assets/save_and_compare_asset.png" alt="Save and Compare" className="feature-visual-asset" />
                </div>
            </div>
        </div>
    );
};

export default SaveAndCompare;
