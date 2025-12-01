/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#EBE7DE]">
      
      {/* Introduction / Story */}
      <div className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight">
            Complexity, <br/> simplified.
          </h2>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            Sola was founded on a simple premise: digital friction costs time. Every incompatible file format, every locked PDF, and every pixelated image is a roadblock to creativity.
          </p>
          <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            We built a suite of 55+ precision tools housed in a calm, distraction-free environment. No ads, no waiting, no complexity. Just the file you need, in the format you need it.
          </p>
          <div className="mt-12 p-8 bg-[#F5F2EB] border-l-4 border-[#2C2A26]">
              <p className="text-lg italic font-serif text-[#2C2A26]">
                  "The ultimate sophistication is simplicity."
              </p>
          </div>
        </div>
      </div>

      {/* Philosophy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        <div className="order-2 lg:order-1 relative h-[400px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200" 
             alt="Office Minimal" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-[#2C2A26]/10"></div>
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#D6D1C7]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5D5A53] mb-6">Security First</span>
           <h3 className="text-3xl md:text-4xl font-serif mb-8 text-[#2C2A26] leading-tight">
             Your data is yours.
           </h3>
           <p className="text-lg text-[#5D5A53] font-light leading-relaxed mb-12 max-w-md">
             We employ industry-standard 256-bit SSL encryption for all file transfers. Files are processed in secure, ephemeral containers and deleted automatically after 60 minutes.
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#2C2A26] text-[#F5F2EB]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6">Efficiency</span>
           <h3 className="text-3xl md:text-4xl font-serif mb-8 text-[#F5F2EB] leading-tight">
             Engineered for speed.
           </h3>
           <p className="text-lg text-[#A8A29E] font-light leading-relaxed mb-12 max-w-md">
             Built by Gregorious Creative Studios, Sola utilizes serverless edge computing to handle heavy conversions (like OCR and Video) without slowing down your browser.
           </p>
        </div>
        <div className="relative h-[400px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" 
             alt="Modern Architecture" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 brightness-90 grayscale"
           />
        </div>
      </div>
    </section>
  );
};

export default About;