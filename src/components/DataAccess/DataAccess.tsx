import React from 'react';
import './DataAccess.css';

const DataAccess: React.FC = () => {
    return (
        <div className="data-access-wrapper">
            <div className="data-access-container">
                {/* Left Side: Content */}
                <div className="data-access-content">
                    <div className="data-access-icon-wrapper">
                        <div className="data-access-icon-inner">
                            <img src="/assets/data-access-icon.svg" alt="Data Access" style={{ width: 24, height: 24 }} />
                        </div>
                    </div>
                    <div className="data-access-text-group">
                        <h2 className="data-access-title">All in one place</h2>
                        <p className="data-access-subtitle">Summarised product quality and feel based on feedback and reviews from real customers.</p>
                    </div>
                </div>

                {/* Right Side: Visual Asset Composition */}
                <div className="feature-visual-container">
                    <img src="/assets/data_access_asset.png" alt="Data Access" className="feature-visual-asset" />
                </div>
            </div>
        </div>
    );
};

export default DataAccess;
