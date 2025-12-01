/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const isLightBackground = currentView === 'dashboard' || currentView === 'tool' || scrolled;

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
          isLightBackground ? 'bg-[#F5F2EB]/90 backdrop-blur-md py-4 shadow-sm border-b border-[#D6D1C7]' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => handleLinkClick(e, 'home')}
            className="text-3xl font-serif font-medium tracking-tight z-50 relative text-[#2C2A26] flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#2C2A26] to-[#5D5A53] rounded-full"></div>
            {BRAND_NAME}
          </a>
          
          {/* Center Links - Desktop */}
          <div className="hidden md:flex items-center gap-12 text-sm font-medium tracking-widest uppercase text-[#2C2A26]">
            <a href="#dashboard" onClick={(e) => handleLinkClick(e, 'dashboard')} className="hover:opacity-60 transition-opacity">All Tools</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-60 transition-opacity">Why Sola</a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6 z-50 relative text-[#2C2A26]">
             <button 
                onClick={(e) => handleLinkClick(e, 'dashboard')}
                className="hidden md:block px-6 py-2 bg-[#2C2A26] text-[#F5F2EB] rounded-full text-xs uppercase tracking-widest hover:bg-[#433E38] transition-colors"
             >
                Start Converting
             </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="block md:hidden focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#F5F2EB] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-xl font-serif font-medium text-[#2C2A26]">
            <a href="#dashboard" onClick={(e) => handleLinkClick(e, 'dashboard')} className="hover:opacity-60 transition-opacity">All Tools</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-60 transition-opacity">About</a>
          </div>
      </div>
    </>
  );
};

export default Navbar;