import React, { useState } from 'react';
import './WaitlistForm.css';

interface WaitlistFormProps {
    inputId?: string;
}

const WaitlistForm: React.FC<WaitlistFormProps> = ({ inputId }) => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');

    const handleJoin = async (e: React.FormEvent) => {
        e.preventDefault();

        // Regex strictly confirming the presence of an '@' and a domain dot.
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!isValid) {
            setStatus('error');
            return;
        }

        setStatus('loading');

        try {
            const endPoint = import.meta.env.VITE_LOOPS_FORM_ENDPOINT || '';
            const response = await fetch(endPoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({ email }).toString()
            });

            if (response.ok) {
                setStatus('success');
            } else {
                throw new Error('Loops API rejected submission');
            }
        } catch (error) {
            console.error('Waitlist submission failed:', error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="waitlist-success-container">
                <div className="waitlist-success-pill">
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.5 7.5L6.5 12.5L16.5 1.5" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Joined Waitlist</span>
                </div>
            </div>
        );
    }

    return (
        <div className="waitlist-form-container">
            <form className="waitlist-input-wrapper" onSubmit={handleJoin}>
                <input
                    id={inputId}
                    type="text"
                    placeholder="Enter email address..."
                    className="waitlist-input"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        // Clean error state upon user interaction
                        if (status === 'error') setStatus('idle');
                    }}
                />
                <button type="submit" className="waitlist-button" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
                </button>
            </form>
            <div className="waitlist-error-block">
                {status === 'error' && (
                    <p className="waitlist-error-message">Failed to join. Please ensure your email is valid.</p>
                )}
            </div>
        </div>
    );
};

export default WaitlistForm;
