/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { TOOLS } from '../constants';
import { Tool } from '../types';

interface ToolGridProps {
  onToolClick: (tool: Tool) => void;
}

const categories = ['All', 'PDF', 'Image', 'Text', 'Security'];

const ProductGrid: React.FC<ToolGridProps> = ({ onToolClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    return TOOLS.filter(tool => {
        const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="dashboard" className="py-24 px-6 md:px-12 bg-[#F5F2EB] min-h-screen">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-[#D6D1C7] pb-8">
          <div>
              <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-4">The Suite</h2>
              <p className="text-[#5D5A53]">55+ Professional tools at your fingertips.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
              {/* Search */}
              <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search tools..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white/50 border border-[#D6D1C7] rounded-lg pl-10 pr-4 py-2 w-full md:w-64 focus:outline-none focus:border-[#2C2A26] transition-colors"
                  />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-[#A8A29E] absolute left-3 top-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === cat 
                        ? 'bg-[#2C2A26] text-[#F5F2EB]' 
                        : 'bg-white border border-[#D6D1C7] text-[#5D5A53] hover:border-[#2C2A26]'
                    }`}
                >
                    {cat}
                </button>
                ))}
            </div>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map(tool => (
            <div 
                key={tool.id} 
                onClick={() => onToolClick(tool)}
                className="group bg-white p-8 rounded-xl border border-[#EBE7DE] hover:border-[#2C2A26] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between h-[280px]"
            >
                <div>
                    <div className="w-12 h-12 bg-[#F5F2EB] rounded-lg flex items-center justify-center mb-6 text-[#2C2A26] group-hover:bg-[#2C2A26] group-hover:text-[#F5F2EB] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} />
                        </svg>
                    </div>
                    <h3 className="text-xl font-serif font-medium text-[#2C2A26] mb-3">{tool.name}</h3>
                    <p className="text-sm font-light text-[#5D5A53] leading-relaxed">{tool.description}</p>
                </div>
                
                <div className="flex justify-between items-center mt-6 pt-6 border-t border-[#F5F2EB]">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#A8A29E]">{tool.category}</span>
                    <span className="w-8 h-8 rounded-full border border-[#D6D1C7] flex items-center justify-center group-hover:bg-[#2C2A26] group-hover:border-[#2C2A26] transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3 text-[#2C2A26] group-hover:text-white">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                        </svg>
                    </span>
                </div>
            </div>
          ))}
        </div>
        
        {filteredTools.length === 0 && (
            <div className="text-center py-24 text-[#A8A29E]">
                <p>No tools found matching your criteria.</p>
            </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;