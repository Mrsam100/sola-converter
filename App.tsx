/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import About from './components/About';
import Footer from './components/Footer';
import { Tool, ViewState } from './types';

function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId === 'home') {
        setView({ type: 'home' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === 'dashboard') {
        setView({ type: 'dashboard' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        // For about, etc.
        const element = document.getElementById(targetId);
        if (element) {
             element.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#D6D1C7] selection:text-[#2C2A26]">
      <Navbar 
          onNavClick={handleNavClick} 
          currentView={view.type}
      />
      
      <main>
        {view.type === 'home' && (
          <>
            <Hero onExplore={() => setView({ type: 'dashboard' })} />
            <ProductGrid 
                onToolClick={(tool) => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setView({ type: 'tool', tool: tool });
                }} 
            />
            <About />
          </>
        )}

        {view.type === 'dashboard' && (
            <div className="pt-24 min-h-screen">
                 <ProductGrid 
                    onToolClick={(tool) => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setView({ type: 'tool', tool: tool });
                    }} 
                />
            </div>
        )}

        {view.type === 'tool' && (
          <ProductDetail 
            tool={view.tool} 
            onBack={() => setView({ type: 'dashboard' })}
          />
        )}
      </main>

      <Footer onLinkClick={handleNavClick} />
    </div>
  );
}

export default App;