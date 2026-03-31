import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer-wrapper">
            <div className="footer-container">
                {/* The "Vibe" Abstract Logo in the top left */}
                <div className="footer-logo-group">
                    <img src="/assets/vibe-logo.svg" alt="Vibe Logo" style={{ width: 120, height: 'auto', filter: 'brightness(0) invert(1)' }} />
                </div>

                {/* The Links grid on the right */}
                <div className="footer-links-grid">
                    <div className="footer-link-column">
                        <h4 className="footer-link-heading">Explore</h4>
                        <a href="#join" className="footer-link-item">Join the waitlist</a>
                        <a href="#collaborate" className="footer-link-item">I want to collaborate</a>
                        <a href="#question" className="footer-link-item">I got a question</a>
                    </div>

                    <div className="footer-link-column">
                        <h4 className="footer-link-heading">Follow us</h4>
                        <a href="#instagram" className="footer-link-item">Instagram</a>
                        <a href="#threads" className="footer-link-item">Threads</a>
                        <a href="#linkedin" className="footer-link-item">LinkedIn</a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <span className="footer-copyright">© 2026 Vibe, All rights reserved</span>
                    <a href="#cookies" className="footer-cookies-link">Cookies settings</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
