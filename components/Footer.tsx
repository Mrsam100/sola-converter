/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { BRAND_NAME, STUDIO_NAME } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-[#EBE7DE] pt-24 pb-12 px-6 text-[#5D5A53] border-t border-[#D6D1C7]">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-5">
          <h4 className="text-2xl font-serif text-[#2C2A26] mb-6">{BRAND_NAME}</h4>
          <p className="max-w-xs font-light leading-relaxed mb-8">
            The professional standard for file conversion. 
            Fast, secure, and beautifully designed.
          </p>
          <div className="flex gap-4">
             {/* Social placeholders */}
             <div className="w-8 h-8 bg-[#D6D1C7] rounded-full hover:bg-[#2C2A26] transition-colors"></div>
             <div className="w-8 h-8 bg-[#D6D1C7] rounded-full hover:bg-[#2C2A26] transition-colors"></div>
             <div className="w-8 h-8 bg-[#D6D1C7] rounded-full hover:bg-[#2C2A26] transition-colors"></div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Suite</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#dashboard" onClick={(e) => onLinkClick(e, 'dashboard')} className="hover:text-[#2C2A26] transition-colors">All Tools</a></li>
            <li><a href="#dashboard" onClick={(e) => onLinkClick(e, 'dashboard')} className="hover:text-[#2C2A26] transition-colors">PDF Converters</a></li>
            <li><a href="#dashboard" onClick={(e) => onLinkClick(e, 'dashboard')} className="hover:text-[#2C2A26] transition-colors">Image Tools</a></li>
            <li><a href="#dashboard" onClick={(e) => onLinkClick(e, 'dashboard')} className="hover:text-[#2C2A26] transition-colors">OCR & Text</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-4">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Legal & Support</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Contact Support</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">API Access</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 pt-8 border-t border-[#D6D1C7] flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest opacity-60">
        <p>&copy; 2025 {STUDIO_NAME}. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Designed in 2025</p>
      </div>
    </footer>
  );
};

export default Footer;