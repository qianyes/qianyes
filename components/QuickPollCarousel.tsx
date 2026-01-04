
import React, { useState, useRef, useMemo } from 'react';
import { DAILY_POLLS } from '../constants'; // Import from constants

const QuickPollCarousel: React.FC = () => {
  const [votes, setVotes] = useState<{ [key: number]: 'left' | 'right' | null }>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false); // State for collapse

  // Calculate Total Participants
  const totalParticipants = useMemo(() => {
    return DAILY_POLLS.reduce((sum, poll) => sum + poll.participants, 0);
  }, []);

  // Refs for Drag Logic
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const isDragging = useRef(false);

  const handleVote = (id: number, side: 'left' | 'right') => {
    if (isDragging.current) return;
    
    if (!votes[id]) {
      setVotes(prev => ({ ...prev, [id]: side }));
    }
  };

  // --- Scroll & Drag Logic ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    isDown.current = true;
    isDragging.current = false;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
    isDragging.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
    setTimeout(() => { isDragging.current = false; }, 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    if (Math.abs(walk) > 5) {
        isDragging.current = true;
    }
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.offsetWidth;
    const scrollPos = scrollRef.current.scrollLeft;
    const index = Math.round(scrollPos / width);
    setActiveIndex(index);
  };

  const scrollToSlide = (index: number) => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.offsetWidth;
    scrollRef.current.scrollTo({
        left: width * index,
        behavior: 'smooth'
    });
  };

  return (
    <div className="mb-8 w-full bg-[#121212] rounded-3xl border border-white/5 overflow-hidden transition-all duration-300">
      
      {/* Header (Always Visible) */}
      <div 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="flex items-center justify-between px-4 py-3 cursor-pointer bg-[#1c1c1e] hover:bg-[#252527] transition-colors"
      >
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                 <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>thumbs_up_down</span>
            </div>
            <div className="flex flex-col">
                <h3 className="text-white font-bold text-sm tracking-tight leading-none mb-1">每日热身</h3>
                <span className="text-[10px] text-gray-500 font-mono">
                    {totalParticipants.toLocaleString()} 人今日参与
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

      {/* Collapsible Content */}
      <div 
        className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${
            isCollapsed ? 'max-h-0 opacity-50' : 'max-h-[300px] opacity-100'
        }`}
      >
        <div className="pt-2 pb-4">
            {/* Carousel Container */}
            <div 
                ref={scrollRef}
                className="w-full overflow-x-auto snap-x snap-mandatory flex no-scrollbar cursor-grab active:cursor-grabbing px-2"
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                onScroll={handleScroll}
            >
                {DAILY_POLLS.map((poll) => {
                const hasVoted = !!votes[poll.id];
                const votedSide = votes[poll.id];

                return (
                    <div key={poll.id} className="min-w-full snap-center px-1">
                    <div className="bg-[#000000] border border-white/10 rounded-2xl p-4 h-[130px] flex flex-col justify-center relative overflow-hidden select-none">
                        
                        {/* Question */}
                        <h4 className="text-gray-200 font-bold text-[14px] mb-4 text-center z-10 relative">
                        {poll.question}
                        </h4>

                        {/* Options Container */}
                        <div className="flex w-full h-10 rounded-xl overflow-hidden relative z-10 bg-[#121212]">
                        
                        {/* Left Option */}
                        <div 
                            onClick={() => handleVote(poll.id, 'left')}
                            className={`relative h-full flex items-center justify-between px-3 cursor-pointer transition-all duration-500 ease-out group
                            ${hasVoted ? '' : 'hover:bg-white/5'}
                            ${hasVoted && votedSide === 'left' ? 'brightness-110' : ''}
                            `}
                            style={{ 
                            width: hasVoted ? `${poll.leftPct}%` : '50%',
                            backgroundColor: hasVoted ? '#39e53d' : 'transparent', 
                            borderRight: hasVoted ? 'none' : '1px solid rgba(255,255,255,0.1)'
                            }}
                        >
                            <span className={`text-[11px] font-bold whitespace-nowrap transition-colors ${hasVoted ? 'text-black' : 'text-gray-300'}`}>
                            {poll.left}
                            </span>
                            {hasVoted && (
                            <span className="text-[11px] font-black text-black animate-in fade-in duration-500">
                                {poll.leftPct}%
                            </span>
                            )}
                        </div>

                        {/* Right Option */}
                        <div 
                            onClick={() => handleVote(poll.id, 'right')}
                            className={`relative h-full flex items-center justify-between px-3 cursor-pointer transition-all duration-500 ease-out
                            ${hasVoted ? '' : 'hover:bg-white/5'}
                            `}
                            style={{ 
                            width: hasVoted ? `${poll.rightPct}%` : '50%',
                            backgroundColor: hasVoted ? '#2a2a2a' : 'transparent', 
                            }}
                        >
                            <div className="flex w-full justify-between items-center">
                                {hasVoted && (
                                <span className="text-[11px] font-black text-white animate-in fade-in duration-500">
                                    {poll.rightPct}%
                                </span>
                                )}
                                <span className={`text-[11px] font-bold whitespace-nowrap ml-auto transition-colors ${hasVoted ? 'text-gray-400' : 'text-gray-300'}`}>
                                {poll.right}
                                </span>
                            </div>
                        </div>

                        </div>
                    </div>
                    </div>
                );
                })}
            </div>

            {/* Pagination Indicators */}
            <div className="flex justify-center gap-1.5 mt-3">
                {DAILY_POLLS.map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => scrollToSlide(idx)}
                    className={`transition-all duration-300 rounded-full ${
                    idx === activeIndex 
                        ? 'w-4 h-1 bg-brand-green' 
                        : 'w-1 h-1 bg-gray-700 hover:bg-gray-500'
                    }`}
                />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default QuickPollCarousel;
