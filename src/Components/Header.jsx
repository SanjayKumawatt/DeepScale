import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../assets/logo.png"

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Navigation items exactly as per the Master Document
  const navLinks = [
    { title: 'Overview', path: '/' },
    { title: 'Platform Infrastructure', path: '/infrastructure' },
    { title: 'The Company', path: '/company' },
    { title: 'Platform Access', path: '/platform-access' },
  ];

  return (
    <>
      {/* 
        DESKTOP SIDEBAR
        Strictly matte, no shadows, off-white background matching the reference.
      */}
      <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-[#f7f7f5] border-r border-neutral-200 py-8 px-6 z-50">
        
        {/* Minimalist Logo - No gradients, no shine */}
        <Link to={"/"} className="mb-12 flex items-center gap-2">
<img src={logo} className='h-12' alt="" />          <span className="text-xl font-bold tracking-tight text-black">
            DeepScale
          </span>
        </Link>

        {/* Primary Navigation */}
        <nav className="flex-1 flex flex-col gap-3">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.title}
                to={link.path}
                className={`relative px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-blue-600' : 'text-neutral-900 hover:text-blue-600'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-blue-600 rounded-full" />
                )}
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* 
          Operational CTA Buttons (Bottom of sidebar)
          Using the exact page names from the Master Document for beta & contact 
        */}
        <div className="flex flex-col gap-3 mt-auto">
         
          
          {/* Solid Black Button for Contact */}
          <Link
            to="/reach-us"
            className="w-full inline-flex justify-center items-center px-4 py-2 bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors"
          >
            Reach Us
          </Link>
        </div>
      </aside>

      {/* 
        MOBILE HEADER
        Becomes a top bar on smaller screens, keeping the same matte aesthetic.
      */}
      <header className="lg:hidden fixed top-0 w-full z-50 bg-[#f7f7f5] border-b border-neutral-200 px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Hexagon className="w-5 h-5 text-black" fill="currentColor" />
          <span className="text-lg font-bold tracking-tight text-black">
            DeepScale
          </span>
        </div>
        
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-black p-1 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[61px] left-0 w-full h-[calc(100vh-61px)] bg-[#f7f7f5] z-40 p-6 flex flex-col border-b border-neutral-200"
          >
            <nav className="flex flex-col gap-4 text-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-medium text-neutral-900 hover:text-blue-600 border-b border-neutral-200 pb-2"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
            
            <div className="flex flex-col gap-3 mt-8">
              
              <Link
                to="/reach-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center px-4 py-3 bg-black text-white font-medium hover:bg-neutral-800 transition-colors"
              >
                Reach Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;