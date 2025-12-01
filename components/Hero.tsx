/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

interface HeroProps {
    onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative w-full h-[90vh] min-h-[600px] overflow-hidden bg-[#EBE7DE]">
      
      {/* Background - Abstract Premium Gradient */}
      <div className="absolute inset-0 w-full h-full">
         <div className="absolute inset-0 bg-gradient-to-br from-[#F5F2EB] via-[#E6E2D6] to-[#D6D1C7] opacity-80"></div>
         {/* Abstract Shapes */}
         <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-white rounded-full blur-[100px] opacity-40 animate-pulse"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#A8A29E] rounded-full blur-[120px] opacity-20"></div>
         
         {/* Texture Overlay */}
         <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
            alt="Abstract Tech" 
            className="w-full h-full object-cover mix-blend-overlay opacity-10"
         />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="animate-fade-in-up max-w-4xl mx-auto">
          <span className="block text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-[#A8A29E] mb-6 px-4 py-2 rounded-full mx-auto w-fit">
            Gregorious Creative Studios
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-normal text-[#2C2A26] tracking-tight mb-8 leading-[1.1]">
            Transform your <br/> <span className="italic text-[#5D5A53]">digital workflow.</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-12">
            The all-in-one converter suite. Seamlessly transform PDFs, Images, Text, and Audio with privacy-first precision.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button 
                onClick={onExplore}
                className="group relative px-10 py-5 bg-[#2C2A26] text-[#F5F2EB] rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-[#433E38] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
                Explore Suite
            </button>
            <a href="#about" className="text-sm font-medium uppercase tracking-widest text-[#5D5A53] hover:text-[#2C2A26] transition-colors underline underline-offset-8">
                Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;