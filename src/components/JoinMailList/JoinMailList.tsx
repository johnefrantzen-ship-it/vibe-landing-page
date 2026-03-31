import React from 'react';
import './JoinMailList.css';
import WaitlistForm from '../WaitlistForm/WaitlistForm';

const JoinMailList: React.FC = () => {
    return (
        <div className="join-list-wrapper">
            <div className="join-list-container">
                {/* Left Side: Content */}
                <div className="join-list-content">
                    <div className="join-list-icon-wrapper">
                        <div className="join-list-icon-inner">
                            <img src="/assets/join-waitlist-icon.svg" alt="Join Waitlist" style={{ width: 24, height: 24 }} />
                        </div>
                    </div>
                    <div className="join-list-text-group">
                        <h2 className="join-list-title">Be part of the change</h2>
                        <p className="join-list-subtitle">We strive to make your shopping experience a delightful and hassle free experience so that you can buy big and bulky furnitures with confidence.</p>
                    </div>

                    <div className="join-list-input-group" style={{ marginTop: 32 }}>
                        <WaitlistForm inputId="join-waitlist-bottom-input" />
                    </div>
                </div>

                {/* Right Side: Visual Asset Composition */}
                <div className="feature-visual-container">
                    <img src="/assets/join_waitlist_asset.png" alt="Join Waitlist" className="feature-visual-asset" />
                </div>
            </div>
        </div>
    );
};

export default JoinMailList;
