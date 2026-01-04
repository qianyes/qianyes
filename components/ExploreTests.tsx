
import React, { useState, useRef } from 'react';
import { EXPLORE_TESTS } from '../constants';

const ExploreTests: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simple drag-to-scroll logic
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    isDown.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => { isDown.current = false; };
  const handleMouseUp = () => { isDown.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Helper to generate CSS patterns
  const getPatternStyle = (index: number) => {
    const opacity = 0.15; // Subtle dark overlay
    const color = `rgba(0,0,0,${opacity})`;
    const type = index % 4;

    switch (type) {
        case 0: // Diagonal Stripes
            return {
                backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 0, transparent 10px)`
            };
        case 1: // Micro Grid
            return {
                backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
                backgroundSize: '16px 16px'
            };
        case 2: // Polka Dots
            return {
                backgroundImage: `radial-gradient(${color} 1.5px, transparent 1.5px)`,
                backgroundSize: '12px 12px'
            };
        case 3: // Checkers (Subtle)
            return {
                backgroundImage: `linear-gradient(45deg, ${color} 25%, transparent 25%), linear-gradient(-45deg, ${color} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${color} 75%), linear-gradient(-45deg, transparent 75%, ${color} 75%)`,
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
            };
        default:
            return {};
    }
  };

  return (
    <div className="mb-8 w-full bg-[#121212] rounded-3xl border border-white/5 overflow-hidden transition-all duration-300">
      
      {/* Header */}
      <div 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="flex items-center justify-between px-4 py-3 cursor-pointer bg-[#1c1c1e] hover:bg-[#252527] transition-colors"
      >
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                 <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>psychology</span>
            </div>
            <div className="flex flex-col">
                <h3 className="text-white font-bold text-sm tracking-tight leading-none mb-1">
                    更多自我探索
                    <span className="ml-2 inline-block px-1.5 py-[1px] bg-red-500/20 text-red-500 text-[9px] rounded font-black uppercase">Viral</span>
                </h3>
                <span className="text-[10px] text-gray-500 font-mono">
                    12个热门心理挑战
                </span>
            </div>
        </div>
        
        {/* Toggle Icon */}
        <button className="text-gray-500 hover:text-white transition-colors">
            <span className={`material-symbols-outlined transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}>
                expand_less
            </span>
        </button>
      </div>

      {/* Content Area */}
      <div 
        className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${
            isCollapsed ? 'max-h-0 opacity-50' : 'max-h-[400px] opacity-100'
        }`}
      >
        <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-3 p-4 no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
        >
            {EXPLORE_TESTS.map((test, index) => (
                <div 
                    key={test.id} 
                    className={`
                        relative flex-shrink-0 w-[140px] aspect-[3/4] rounded-2xl overflow-hidden snap-start group
                        bg-gradient-to-br ${test.gradient}
                        border border-white/10
                    `}
                >
                    {/* 1. Dark Pattern Overlay */}
                    <div 
                        className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay"
                        style={getPatternStyle(index)}
                    ></div>

                    {/* 2. Large Watermark Icon (Abstract Art) */}
                    <div className="absolute -bottom-6 -right-6 text-black/10 z-0 pointer-events-none transform -rotate-12 group-hover:scale-110 transition-transform duration-700">
                        <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>
                            {test.icon}
                        </span>
                    </div>

                    {/* 3. Gradient Shade for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-0"></div>

                    {/* Glass Overlay effect for shine */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none mix-blend-overlay"></div>
                    
                    {/* Top Badges */}
                    <div className="absolute top-2 left-2 flex gap-1 z-20">
                        {test.isHot && (
                            <span className="px-1.5 py-0.5 bg-black/40 backdrop-blur-md rounded text-[9px] font-bold text-white border border-white/10 flex items-center gap-0.5 shadow-sm">
                                <span className="material-symbols-outlined text-orange-500 text-[10px]">local_fire_department</span>
                                HOT
                            </span>
                        )}
                        {test.isNew && (
                            <span className="px-1.5 py-0.5 bg-brand-green text-black rounded text-[9px] font-bold shadow-sm shadow-brand-green/20">
                                NEW
                            </span>
                        )}
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 p-3 flex flex-col justify-between z-20">
                        {/* Icon Container - Floating Glass Circle */}
                        <div className="self-end w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg group-hover:scale-110 transition-transform">
                             <span className="material-symbols-outlined text-[18px] drop-shadow-md">{test.icon}</span>
                        </div>

                        <div className="relative">
                            <span className="text-[9px] text-white/90 uppercase tracking-wider font-bold mb-1 block opacity-80">
                                {test.category}
                            </span>
                            <h4 className="text-white font-bold text-[15px] leading-tight mb-1 drop-shadow-lg">
                                {test.title}
                            </h4>
                            <p className="text-[10px] text-white/70 font-mono mb-2 line-clamp-1">
                                {test.subtitle}
                            </p>
                            <div className="flex items-center gap-1 text-[9px] text-white/60 bg-black/20 self-start px-1.5 py-0.5 rounded-md backdrop-blur-sm border border-white/5 inline-flex">
                                <span className="material-symbols-outlined text-[10px]">person</span>
                                {test.participants}
                            </div>
                        </div>
                    </div>

                    {/* Hover Border Highlight */}
                    <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none z-30"></div>
                </div>
            ))}
            
            {/* Spacer for right padding */}
            <div className="w-1 flex-shrink-0"></div>
        </div>
      </div>
    </div>
  );
};

export default ExploreTests;
