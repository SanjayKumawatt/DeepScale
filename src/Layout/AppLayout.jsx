import React from 'react';
import Header from '../Components/Header';
import { Outlet } from 'react-router-dom';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/Scrolltotop';

const AppLayout = () => {
    return (

        <div className="min-h-screen bg-[#f7f7f5] font-sans text-neutral-900 flex">
            <ScrollToTop/>
            <Header />
            <div className="flex-1 flex flex-col min-h-screen lg:ml-64 w-full">
                <main className="flex-grow pt-[61px] lg:pt-0">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default AppLayout;