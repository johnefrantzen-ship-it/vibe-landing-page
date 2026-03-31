import React from 'react';
import './Header.css';

const Header: React.FC = () => {
    return (
        <div className="header-container">
            <div className="header-inner">
                <div className="header-logo-group">
                    <div className="header-text-im">I’m</div>
                    <div className="header-custom-logo">
                        <img src="/assets/vibe-logo.svg" alt="Vibe Logo" />
                    </div>
                </div>
                <div className="header-action">
                    <button
                        className="join-waitlist-btn"
                        onClick={() => {
                            const input = document.getElementById('join-waitlist-bottom-input');
                            if (input) {
                                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                setTimeout(() => input.focus(), 600);
                            }
                        }}
                    >
                        Join the waitlist
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Header;
