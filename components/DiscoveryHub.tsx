
import React, { useState, useRef, useMemo } from 'react';
import { DAILY_POLLS, EXPLORE_TESTS } from '../constants';

type TabType = 'POLLS' | 'TESTS';

const DiscoveryHub: React.FC = () => {
  // Changed default to 'TESTS' so user sees the new badges immediately
  const [activeTab, setActiveTab] = useState<TabType>('TESTS');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [votes, setVotes] = useState<{ [key: number]: 'left' | 'right' | null }>({});

  // --- Calculate Total Participants for Immersion ---
  const totalParticipants = useMemo(() => {
    return DAILY_POLLS.reduce((acc, curr) => acc + curr.participants, 0);
  }, []);

  // --- Scroll Logic ---
  const scrollRef = useRef<HTMLDivElement>(null);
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

  // --- Poll Logic ---
  const handleVote = (id: number, side: 'left' | 'right') => {
    if (!votes[id]) {
      setVotes(prev => ({ ...prev, [id]: side }));
    }
  };

  // --- Pattern Logic for Tests ---
  const getPatternStyle = (index: number) => {
    const opacity = 0.15;
    const color = `rgba(0,0,0,${opacity})`;
    const type = index % 4;
    switch (type) {
        case 0: return { backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 0, transparent 10px)` };
        case 1: return { backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`, backgroundSize: '16px 16px' };
        case 2: return { backgroundImage: `radial-gradient(${color} 1.5px, transparent 1.5px)`, backgroundSize: '12px 12px' };
        case 3: return { backgroundImage: `linear-gradient(45deg, ${color} 25%, transparent 25%), linear-gradient(-45deg, ${color} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${color} 75%), linear-gradient(-45deg, transparent 75%, ${color} 75%)`, backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' };
        default: return {};
    }
  };

  return (
    <div className="mb-8 w-full bg-[#121212] rounded-3xl border border-white/5 overflow-hidden transition-all duration-300 relative group/hub shadow-lg">
      
      {/* --- Unified Header (Tabs) --- */}
      <div className="flex items-center justify-between border-b border-white/5 bg-[#1c1c1e]">
        
        <div className="flex items-stretch h-14">
            {/* Tab 1: Polls */}
            <button 
                onClick={() => { setActiveTab('POLLS'); setIsCollapsed(false); }}
                className={`relative px-5 flex items-center gap-2 transition-all duration-300 ${
                    activeTab === 'POLLS' ? 'bg-[#121212] text-white' : 'bg-transparent text-gray-500 hover:text-gray-300'
                }`}
            >
                <span className={`material-symbols-outlined transition-colors ${activeTab === 'POLLS' ? 'text-brand-green' : 'text-gray-600'}`} style={{ fontSize: '20px' }}>
                    thumbs_up_down
                </span>
                <span className="text-sm font-bold tracking-tight">每日热身</span>
                {activeTab === 'POLLS' && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-green shadow-[0_0_8px_#39e53d]"></div>
                )}
            </button>

            {/* Divider */}
            <div className="w-[1px] bg-white/5 my-3"></div>

            {/* Tab 2: Tests */}
            <button 
                onClick={() => { setActiveTab('TESTS'); setIsCollapsed(false); }}
                className={`relative px-5 flex items-center gap-2 transition-all duration-300 ${
                    activeTab === 'TESTS' ? 'bg-[#121212] text-white' : 'bg-transparent text-gray-500 hover:text-gray-300'
                }`}
            >
                <span className={`material-symbols-outlined transition-colors ${activeTab === 'TESTS' ? 'text-accent-purple' : 'text-gray-600'}`} style={{ fontSize: '20px' }}>
                    psychology
                </span>
                <span className="text-sm font-bold tracking-tight">更多探索</span>
                {activeTab === 'TESTS' && (
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent-purple shadow-[0_0_8px_#a855f7]"></div>
                )}
            </button>
        </div>

        {/* Collapse Toggle */}
        <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-14 h-14 flex items-center justify-center text-gray-500 hover:text-white transition-colors border-l border-white/5"
        >
            <span className={`material-symbols-outlined transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}>
                expand_less
            </span>
        </button>
      </div>

      {/* --- Content Area --- */}
      <div 
        className={`transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden bg-[#121212] flex flex-col ${
            isCollapsed ? 'max-h-0 opacity-50' : 'max-h-[440px] opacity-100'
        }`}
      >
         
         {/* Stats Header for Polls (Immersion Feature) */}
         {activeTab === 'POLLS' && (
            <div className="px-4 pt-3 pb-1 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
                        </span>
                        <span className="text-xs text-gray-300">
                            今日已有 <span className="font-mono font-bold text-white text-sm">{totalParticipants.toLocaleString()}</span> 人参与共振
                        </span>
                    </div>
                </div>
            </div>
         )}

         {/* Scrollable List */}
         <div 
            key={activeTab}
            ref={scrollRef}
            className="flex overflow-x-auto gap-3 p-4 no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing min-h-[160px]"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
         >
            {/* --- RENDER POLLS --- */}
            {activeTab === 'POLLS' && DAILY_POLLS.map((poll) => {
                const hasVoted = !!votes[poll.id];
                const votedSide = votes[poll.id];
                return (
                    <div key={poll.id} className="min-w-full snap-center px-1 animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="bg-[#050505] border border-white/10 rounded-2xl p-4 h-[130px] flex flex-col justify-center relative overflow-hidden select-none">
                            <h4 className="text-gray-200 font-bold text-[14px] mb-4 text-center z-10 relative">
                                {poll.question}
                            </h4>
                            <div className="flex w-full h-10 rounded-xl overflow-hidden relative z-10 bg-[#121212]">
                                {/* Left */}
                                <div 
                                    onClick={() => handleVote(poll.id, 'left')}
                                    className={`relative h-full flex items-center justify-between px-3 cursor-pointer transition-all duration-500 ease-out ${hasVoted ? '' : 'hover:bg-white/5'} ${hasVoted && votedSide === 'left' ? 'brightness-110' : ''}`}
                                    style={{ width: hasVoted ? `${poll.leftPct}%` : '50%', backgroundColor: hasVoted ? '#39e53d' : 'transparent', borderRight: hasVoted ? 'none' : '1px solid rgba(255,255,255,0.1)' }}
                                >
                                    <span className={`text-[11px] font-bold whitespace-nowrap ${hasVoted ? 'text-black' : 'text-gray-300'}`}>{poll.left}</span>
                                    {hasVoted && <span className="text-[11px] font-black text-black">{poll.leftPct}%</span>}
                                </div>
                                {/* Right */}
                                <div 
                                    onClick={() => handleVote(poll.id, 'right')}
                                    className={`relative h-full flex items-center justify-between px-3 cursor-pointer transition-all duration-500 ease-out ${hasVoted ? '' : 'hover:bg-white/5'}`}
                                    style={{ width: hasVoted ? `${poll.rightPct}%` : '50%', backgroundColor: hasVoted ? '#2a2a2a' : 'transparent' }}
                                >
                                    <div className="flex w-full justify-between items-center">
                                        {hasVoted && <span className="text-[11px] font-black text-white">{poll.rightPct}%</span>}
                                        <span className={`text-[11px] font-bold whitespace-nowrap ml-auto ${hasVoted ? 'text-gray-400' : 'text-gray-300'}`}>{poll.right}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-4 text-[9px] text-gray-600 font-mono">
                                {poll.participants} 参与
                            </div>
                        </div>
                    </div>
                );
            })}

            {/* --- RENDER TESTS --- */}
            {activeTab === 'TESTS' && EXPLORE_TESTS.map((test, index) => (
                <div 
                    key={test.id} 
                    className="relative flex-shrink-0 w-[140px] aspect-[3/4] rounded-2xl overflow-hidden snap-start group border border-white/10 animate-in fade-in zoom-in-95 duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                     {/* Background & Patterns */}
                     <div className={`absolute inset-0 bg-gradient-to-br ${test.gradient}`}></div>
                     <div className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay" style={getPatternStyle(index)}></div>
                     <div className="absolute -bottom-6 -right-6 text-black/10 z-0 pointer-events-none transform -rotate-12 group-hover:scale-110 transition-transform duration-700">
                        <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>{test.icon}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-0"></div>
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none mix-blend-overlay"></div>
                    
                    {/* Badges (Hot/New) */}
                    <div className="absolute top-2 left-2 flex gap-1 z-20">
                        {test.isHot && <span className="px-1.5 py-0.5 bg-black/40 backdrop-blur-md rounded text-[9px] font-bold text-white border border-white/10 flex items-center gap-0.5 shadow-sm"><span className="material-symbols-outlined text-orange-500 text-[10px]">local_fire_department</span>HOT</span>}
                        {test.isNew && <span className="px-1.5 py-0.5 bg-brand-green text-black rounded text-[9px] font-bold shadow-sm shadow-brand-green/20">NEW</span>}
                    </div>

                    {/* Price Badge - Top Right (Visible on ALL tests) */}
                    <div className="absolute top-2 right-2 z-20">
                        <div className={`px-2 py-1 rounded-lg backdrop-blur-md border text-[10px] font-bold flex items-center gap-1 shadow-lg ${
                            (test.price || 0) > 0 
                            ? 'bg-black/80 border-yellow-500/50 text-yellow-400 shadow-yellow-500/10' 
                            : 'bg-black/60 border-brand-green/30 text-brand-green'
                        }`}>
                            {(test.price || 0) > 0 ? (
                                <>
                                    <span className="material-symbols-outlined text-[12px] filled text-yellow-400">monetization_on</span>
                                    <span>{test.price}</span>
                                </>
                            ) : (
                                <span className="tracking-wide">免费</span>
                            )}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 p-3 flex flex-col justify-between z-20">
                        <div className="self-end w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg group-hover:scale-110 transition-transform">
                             <span className="material-symbols-outlined text-[18px] drop-shadow-md">{test.icon}</span>
                        </div>
                        <div className="relative">
                            <span className="text-[9px] text-white/90 uppercase tracking-wider font-bold mb-1 block opacity-80">{test.category}</span>
                            <h4 className="text-white font-bold text-[15px] leading-tight mb-1 drop-shadow-lg">{test.title}</h4>
                            <p className="text-[10px] text-white/70 font-mono mb-2 line-clamp-1">{test.subtitle}</p>
                            <div className="flex items-center gap-1 text-[9px] text-white/60 bg-black/20 self-start px-1.5 py-0.5 rounded-md backdrop-blur-sm border border-white/5 inline-flex">
                                <span className="material-symbols-outlined text-[10px]">person</span>{test.participants}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Spacer */}
            <div className="w-1 flex-shrink-0"></div>
         </div>
      </div>
    </div>
  );
};

export default DiscoveryHub;
