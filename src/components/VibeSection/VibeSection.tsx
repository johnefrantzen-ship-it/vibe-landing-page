import React from 'react';
import './VibeSection.css';

const VibeSection: React.FC = () => {
    return (
        <div className="vibe-section-wrapper">
            <div className="vibe-section-container">
                {/* Left Side: Content */}
                <div className="vibe-section-content">
                    <div className="vibe-section-icon-wrapper">
                        <div className="vibe-section-icon-inner">
                            <img src="/assets/vibe-this-icon.svg" alt="Vibe This" style={{ width: 24, height: 24 }} />
                        </div>
                    </div>
                    <div className="vibe-section-text-group">
                        <h2 className="vibe-section-title">See it before your purchase</h2>
                        <p className="vibe-section-subtitle">We’ll merge any product into your image, so that you can see how the armchair looks and feels in your space.</p>
                    </div>
                </div>

                {/* Right Side: Visual Asset Composition */}
                <div className="feature-visual-container">
                    <img src="/assets/vibe_this_asset.png" alt="Vibe This" className="feature-visual-asset" />
                </div>
            </div>
        </div>
    );
};

export default VibeSection;
