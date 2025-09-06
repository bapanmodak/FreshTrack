import React, { useState } from 'react';
import { Outlet } from 'react-router';
import NavBar from '../pages/Shared/NavBar';
import Footer from '../pages/Shared/Footer';
import { ToastContainer } from 'react-toastify';

const RootLayout = () => {

    const [theme, setTheme] = useState("light")

    return (
        <div data-theme={theme} className='max-w-[1440px] mx-auto'>
            <NavBar theme={theme} setTheme={setTheme} />
            <div className="min-h-[90vh]">
                <Outlet />
            </div>
            <Footer />
            <ToastContainer
                position="top-right" // টোস্টের অবস্থান
                autoClose={3000} // ৩ সেকেন্ড পর অটোমেটিকভাবে বন্ধ হবে
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={theme} // থিমের সাথে টোস্টের থিম সিঙ্ক করা হলো
            />
        </div>
    );
};

export default RootLayout;