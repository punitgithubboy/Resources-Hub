import React from 'react';
import Navbar from './Navbar';

import Footer from './Footer.jsx';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 w-full pt-[var(--orbit-navbar-height)]">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
