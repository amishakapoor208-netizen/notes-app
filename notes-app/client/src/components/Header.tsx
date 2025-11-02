import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header-inner">
                <h1 className="brand">Notes</h1>
                <div className="header-actions">
                    <input className="search" placeholder="Search notes..." aria-label="Search notes" />
                    <button className="new-note">+ New</button>
                </div>
            </div>
        </header>
    );
};

export default Header;