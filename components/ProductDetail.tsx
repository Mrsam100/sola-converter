/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useRef } from 'react';
import { Tool, ProcessState } from '../types';

interface ToolDetailProps {
  tool: Tool;
  onBack: () => void;
}

const ProductDetail: React.FC<ToolDetailProps> = ({ tool, onBack }) => {
  const [state, setState] = useState<ProcessState>(ProcessState.IDLE);
  const [fileName, setFileName] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          setFileName(e.target.files[0].name);
          setState(ProcessState.UPLOADING);
          // Simulate upload
          setTimeout(() => setState(ProcessState.IDLE), 800);
      }
  };

  const handleConvert = () => {
      if (!fileName) return;
      setState(ProcessState.CONVERTING);
      
      // Simulate conversion progress
      let p = 0;
      const interval = setInterval(() => {
          p += 5;
          setProgress(p);
          if (p >= 100) {
              clearInterval(interval);
              setState(ProcessState.COMPLETED);
          }
      }, 100);
  };

  const handleReset = () => {
      setState(ProcessState.IDLE);
      setFileName('');
      setProgress(0);
  };

  return (
    <div className="pt-32 min-h-screen bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-4xl mx-auto px-6 pb-24">
        
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Dashboard
        </button>

        {/* Main Interface Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-[#2C2A26]/5 overflow-hidden border border-[#D6D1C7]">
            {/* Header */}
            <div className="bg-[#EBE7DE] p-8 md:p-12 text-center border-b border-[#D6D1C7]">
                <div className="w-16 h-16 bg-[#2C2A26] rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#F5F2EB] shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d={tool.icon} />
                    </svg>
                </div>
                <h1 className="text-3xl md:text-4xl font-serif text-[#2C2A26] mb-4">{tool.name}</h1>
                <p className="text-[#5D5A53] max-w-lg mx-auto">{tool.description}</p>
            </div>

            {/* Functional Area */}
            <div className="p-8 md:p-16">
                
                {state === ProcessState.IDLE || state === ProcessState.UPLOADING ? (
                    <div 
                        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
                            fileName ? 'border-[#2C2A26] bg-[#F5F2EB]/50' : 'border-[#D6D1C7] hover:border-[#A8A29E] hover:bg-[#F9F8F6]'
                        }`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input 
                            type="file" 
                            className="hidden" 
                            ref={fileInputRef} 
                            onChange={handleFileSelect} 
                        />
                        
                        {fileName ? (
                             <div className="flex flex-col items-center animate-fade-in-up">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-[#2C2A26] mb-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                                <span className="font-serif text-lg text-[#2C2A26] block mb-2">{fileName}</span>
                                <span className="text-sm text-[#A8A29E]">Ready to convert</span>
                             </div>
                        ) : (
                            <div className="flex flex-col items-center cursor-pointer">
                                <div className="w-16 h-16 bg-[#F5F2EB] rounded-full flex items-center justify-center mb-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-[#5D5A53]">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                                    </svg>
                                </div>
                                <span className="text-lg font-medium text-[#2C2A26] mb-2">Drop your file here</span>
                                <span className="text-sm text-[#A8A29E]">or click to browse</span>
                            </div>
                        )}
                    </div>
                ) : state === ProcessState.CONVERTING ? (
                    <div className="text-center py-12">
                        <div className="max-w-xs mx-auto mb-8">
                             <div className="w-full bg-[#EBE7DE] rounded-full h-2">
                                <div 
                                    className="bg-[#2C2A26] h-2 rounded-full transition-all duration-100 ease-linear"
                                    style={{ width: `${progress}%` }}
                                ></div>
                             </div>
                        </div>
                        <h3 className="text-xl font-serif text-[#2C2A26] mb-2 animate-pulse">Converting...</h3>
                        <p className="text-[#A8A29E] text-sm">Please wait while we process your document.</p>
                    </div>
                ) : (
                    <div className="text-center py-8 animate-fade-in-up">
                         <div className="w-20 h-20 bg-[#2C2A26] rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-serif text-[#2C2A26] mb-2">Success!</h3>
                        <p className="text-[#5D5A53] mb-8">Your file has been converted successfully.</p>
                        
                        <div className="flex justify-center gap-4">
                            <button className="px-8 py-4 bg-[#2C2A26] text-white rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-[#433E38] transition-colors shadow-lg">
                                Download File
                            </button>
                            <button 
                                onClick={handleReset}
                                className="px-8 py-4 bg-transparent border border-[#D6D1C7] text-[#5D5A53] rounded-lg text-sm font-bold uppercase tracking-widest hover:border-[#2C2A26] hover:text-[#2C2A26] transition-colors"
                            >
                                Convert Another
                            </button>
                        </div>
                    </div>
                )}

                {/* Actions when file is selected */}
                {state === ProcessState.IDLE && fileName && (
                    <div className="mt-8 flex justify-center">
                        <button 
                            onClick={handleConvert}
                            className="w-full md:w-auto px-12 py-4 bg-[#2C2A26] text-white rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-[#433E38] hover:shadow-lg transition-all"
                        >
                            Convert Now
                        </button>
                    </div>
                )}
            </div>

            {/* Footer of card */}
            <div className="bg-[#F9F8F6] p-6 text-center border-t border-[#D6D1C7]">
                 <p className="text-xs text-[#A8A29E] flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                    Files are encrypted and automatically deleted after 1 hour.
                 </p>
            </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                <h4 className="font-serif text-lg text-[#2C2A26] mb-2">High Precision</h4>
                <p className="text-sm text-[#5D5A53] leading-relaxed">Sola algorithms maintain formatting, fonts, and layouts during conversion.</p>
            </div>
            <div>
                <h4 className="font-serif text-lg text-[#2C2A26] mb-2">Cloud Powered</h4>
                <p className="text-sm text-[#5D5A53] leading-relaxed">Processing happens on secure cloud servers, saving your battery and CPU.</p>
            </div>
            <div>
                <h4 className="font-serif text-lg text-[#2C2A26] mb-2">Universal Compatibility</h4>
                <p className="text-sm text-[#5D5A53] leading-relaxed">Works on Mac, Windows, Linux, and Mobile devices seamlessly.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;