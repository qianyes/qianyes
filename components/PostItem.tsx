
import React, { useState } from 'react';
import { PostData, PostType } from '../types';
import { RADAR_LABELS } from '../constants';

interface PostItemProps {
  post: PostData;
  userHasTakenTest?: boolean; // New prop: Does the current viewer have the identity for this test?
  onTakeTest?: (testId: string) => void; // Callback to open the test modal
}

const PostItem: React.FC<PostItemProps> = ({ post, userHasTakenTest = false, onTakeTest }) => {
  const { user, content, type, timeAgo, images, stats, extraBadge, matchData, testData, price, isLocked } = post;
  
  // Local state to handle unlocking UI for this session
  const [isUnlocked, setIsUnlocked] = useState(!isLocked);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [matchResult, setMatchResult] = useState<number | null>(null);
  // State to show the full detailed card after clicking the match result
  const [showFullDetails, setShowFullDetails] = useState(false);

  const handleUnlock = () => {
    setIsUnlocking(true);
    // Simulate payment API call
    setTimeout(() => {
        setIsUnlocking(false);
        setIsUnlocked(true);
        // Auto-generate match result on unlock
        setMatchResult(Math.floor(Math.random() * (100 - 75 + 1)) + 75);
    }, 1500);
  };

  const handleTakeTestClick = () => {
      if (testData?.testId && onTakeTest) {
          onTakeTest(testData.testId);
      }
  };

  // Helper to draw Radar Chart (Mini version for PostItem)
  const renderRadarChart = (values: number[] = [], isLockedVisual = false) => {
    const defaultValues = [80, 50, 70, 40, 90]; // fallback
    const data = values.length > 0 ? values : defaultValues;
    
    // Geometry
    const size = 32; // Radius
    const centerX = 50; 
    const centerY = 50; 
    const angleStep = (Math.PI * 2) / 5;
    
    // Calculate points for the data polygon
    const points = data.map((val, i) => {
      const angle = i * angleStep - Math.PI / 2; // Start from top
      const r = (val / 100) * size;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');

    const webs = [100].map(p => {
       const pts = Array(5).fill(0).map((_, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const r = (p / 100) * size;
          const x = centerX + r * Math.cos(angle);
          const y = centerY + r * Math.sin(angle);
          return `${x},${y}`;
       }).join(' ');
       return <polygon key={p} points={pts} fill="none" stroke={isLockedVisual ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.15)"} strokeWidth="0.5" />;
    });

    // Generate Labels
    const labels = RADAR_LABELS.map((label, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = size + 10; // Distance text from center
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        return (
            <text 
                key={i} x={x} y={y} 
                fill={isLockedVisual ? "#4b5563" : "#6b7280"} fontSize="5" fontWeight="500"
                textAnchor="middle" dominantBaseline="middle"
                className="uppercase"
            >
                {label}
            </text>
        );
    });

    return (
        <svg width="100" height="100" viewBox="0 0 100 100" className="mx-auto block overflow-visible">
            {webs}
            <polygon 
                points={points} 
                fill={isLockedVisual ? "rgba(255,255,255,0.05)" : "rgba(57, 229, 61, 0.25)"} 
                stroke={isLockedVisual ? "rgba(255,255,255,0.1)" : "#39e53d"} 
                strokeWidth={isLockedVisual ? "0.5" : "1"} 
                className={isLockedVisual ? "animate-pulse" : ""}
            />
            {labels}
        </svg>
    );
  };

  const renderContent = () => {
    // --- LOCKED CONTENT UI (Redesigned: Cyber-Mystic Container) ---
    if (!isUnlocked && price) {
        // Condition: Has the user taken the test?
        // If NO: Show "Get Identity" button
        // If YES: Show "Unlock" button
        
        return (
            <div className="mt-3 relative w-full aspect-[16/10] rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/10 group select-none shadow-inner">
                
                {/* 1. Background Grid & Animation */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent opacity-50"></div>
                
                {/* 2. Visual Teaser (Ghost Radar) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 blur-[2px] scale-125 pointer-events-none">
                     {/* Pass true to render a "ghost" version */}
                     {renderRadarChart(testData?.dimensions?.map(d => d.value), true)}
                </div>

                {/* 3. Scanning Line Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent opacity-50 animate-[scan_3s_linear_infinite]"></div>

                {/* 4. Foreground Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    
                    {/* Locked Icon with Rings */}
                    <div className="relative mb-5">
                        <div className={`absolute inset-0 rounded-full blur-xl animate-pulse ${userHasTakenTest ? 'bg-pink-500/20' : 'bg-blue-500/20'}`}></div>
                        <div className="w-14 h-14 rounded-full bg-[#1c1c1e]/80 border border-white/10 backdrop-blur-md flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                            <span className={`material-symbols-outlined text-2xl ${userHasTakenTest ? 'text-gray-300' : 'text-blue-300'}`}>
                                {userHasTakenTest ? 'lock' : 'fingerprint'}
                            </span>
                        </div>
                        {/* Orbiting Ring */}
                        <div className={`absolute inset-[-6px] rounded-full border border-t-transparent animate-spin duration-[3s] ${userHasTakenTest ? 'border-pink-500/30' : 'border-blue-500/30'}`}></div>
                    </div>

                    {/* Text Info */}
                    <div className="text-center mb-6 px-8">
                         <div className="flex items-center justify-center gap-2 mb-1">
                             <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${userHasTakenTest ? 'bg-pink-500' : 'bg-blue-500'}`}></span>
                             <h3 className="text-white font-bold text-[15px] tracking-wide text-shadow-sm">
                                {userHasTakenTest ? '隐藏的灵魂报告' : '身份数据缺失'}
                             </h3>
                         </div>
                         <p className="text-[10px] text-gray-500 font-mono tracking-wider">
                            {userHasTakenTest ? 'ENCRYPTED RESONANCE DATA' : 'IDENTITY REQUIRED TO MATCH'}
                         </p>
                    </div>

                    {/* ACTION BUTTON */}
                    {userHasTakenTest ? (
                        // CASE A: User HAS taken test -> Pay to Unlock
                        <button 
                            onClick={handleUnlock}
                            disabled={isUnlocking}
                            className="group/btn relative px-1 py-1 rounded-full bg-gradient-to-r from-[#d946ef] to-[#db2777] shadow-[0_0_25px_rgba(219,39,119,0.4)] active:scale-95 transition-transform"
                        >
                            <div className="relative bg-black/20 rounded-full px-6 py-2.5 flex items-center gap-3 backdrop-blur-[1px] group-hover/btn:bg-transparent transition-colors border border-white/20">
                                <div className="flex flex-col items-start leading-none gap-0.5">
                                    <span className="text-[10px] font-medium text-pink-100/90 tracking-wide uppercase">Unlock Result</span>
                                    <span className="text-[15px] font-black text-white italic tracking-tight">{price} Coins</span>
                                </div>
                                <div className="h-6 w-[1px] bg-white/30 mx-1"></div>
                                {isUnlocking ? (
                                    <span className="material-symbols-outlined animate-spin text-white">sync</span>
                                ) : (
                                    <span className="material-symbols-outlined text-white group-hover/btn:translate-x-1 transition-transform">key</span>
                                )}
                            </div>
                        </button>
                    ) : (
                        // CASE B: User has NOT taken test -> Go Take Test
                        <button 
                            onClick={handleTakeTestClick}
                            className="group/btn relative px-1 py-1 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] shadow-[0_0_25px_rgba(6,182,212,0.4)] active:scale-95 transition-transform"
                        >
                            <div className="relative bg-black/20 rounded-full px-6 py-2.5 flex items-center gap-3 backdrop-blur-[1px] group-hover/btn:bg-transparent transition-colors border border-white/20">
                                <div className="flex flex-col items-start leading-none gap-0.5">
                                    <span className="text-[10px] font-medium text-blue-100/90 tracking-wide uppercase">Get Identity</span>
                                    <span className="text-[15px] font-black text-white italic tracking-tight">Free Test</span>
                                </div>
                                <div className="h-6 w-[1px] bg-white/30 mx-1"></div>
                                <span className="material-symbols-outlined text-white group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                            </div>
                        </button>
                    )}
                    
                </div>
            </div>
        );
    }

    // --- UNLOCKED / NORMAL CONTENT ---
    switch (type) {
      case PostType.IMAGE:
        return (
          <div className="mt-3 relative w-full aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-gray-800">
            {images && images[0] && (
              <img 
                src={images[0]} 
                alt="Post content" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            )}
          </div>
        );

      case PostType.QUOTE:
        return (
          <div className="mt-3 bg-[#1c1c1e] rounded-2xl p-6 border border-white/5 relative overflow-hidden">
            <span className="absolute top-2 right-4 text-5xl text-white/10 font-serif">”</span>
            <p className="text-[17px] leading-relaxed text-gray-200 font-normal">
              {content}
            </p>
          </div>
        );

      case PostType.MATCH_CHART:
        if (!matchData) return null;
        return (
          <div className="mt-3 bg-gradient-to-br from-[#1c1c1e] to-black rounded-2xl p-5 border border-brand-green/30 relative overflow-hidden">
             <div className="flex items-center justify-between">
                <div className="flex -space-x-3">
                    <img src={user.avatarUrl} className="w-12 h-12 rounded-full border-2 border-black" />
                    <img src={matchData.targetUserAvatar} className="w-12 h-12 rounded-full border-2 border-black grayscale" />
                </div>
                <div className="text-right">
                    <span className="text-3xl font-black italic text-brand-green">{matchData.matchScore}%</span>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Soul Match</p>
                </div>
             </div>
             <p className="mt-3 text-sm text-gray-300">与 <span className="text-white font-bold">{matchData.targetUserName}</span> 的{matchData.matchCategory}报告</p>
          </div>
        );

      case PostType.TEST_RESULT:
        if (!testData) return null;
        
        // --- 1. PREVIEW CARD (Unlocked state in feed) ---
        if (!showFullDetails) {
            return (
                <div className="mt-3 rounded-3xl bg-[#1c1c1e] border border-white/10 overflow-hidden animate-in fade-in group relative">
                    {/* Header bg glow */}
                    <div className={`absolute top-0 inset-x-0 h-24 bg-gradient-to-b ${testData.colorTheme || 'from-gray-800'} to-transparent opacity-20 pointer-events-none`}></div>

                    {/* Header Info */}
                    <div className="relative px-5 py-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg bg-white/5 border border-white/10 shadow-sm backdrop-blur-md`}>
                                {testData.badgeIcon}
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-[13px] leading-tight">{testData.testName}</h3>
                                <div className="flex items-center gap-1">
                                    <span className="w-1 h-1 rounded-full bg-green-500"></span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-wider">Analysis Ready</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Match Visual */}
                    <div 
                        onClick={() => setShowFullDetails(true)}
                        className="px-5 pb-5 pt-1 cursor-pointer"
                    >
                        <div className="relative bg-[#121212] rounded-2xl p-4 border border-white/5 flex items-center justify-between overflow-hidden">
                             {/* Background line */}
                             <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-white/5 -z-0"></div>

                             {/* Avatar 1 */}
                             <div className="relative z-10 flex flex-col items-center gap-2">
                                <div className="p-0.5 rounded-full border border-dashed border-gray-600">
                                    <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop" className="w-10 h-10 rounded-full" />
                                </div>
                             </div>

                             {/* Center Score */}
                             <div className="relative z-10 flex flex-col items-center bg-[#1c1c1e] px-3 py-1 rounded-xl border border-white/10 shadow-xl">
                                 <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-0.5">Match</span>
                                 <span className="text-3xl font-black italic text-brand-green drop-shadow-[0_0_10px_rgba(57,229,61,0.3)]">
                                     {matchResult || 92}%
                                 </span>
                             </div>

                             {/* Avatar 2 */}
                             <div className="relative z-10 flex flex-col items-center gap-2">
                                <div className="p-0.5 rounded-full border border-dashed border-gray-600">
                                    <img src={user.avatarUrl} className="w-10 h-10 rounded-full" />
                                </div>
                             </div>
                        </div>

                        {/* CTA Footer */}
                        <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-gray-400 group-hover:text-white transition-colors">
                            <span>点击查看详细灵魂报告</span>
                            <span className="material-symbols-outlined text-sm">expand_more</span>
                        </div>
                    </div>
                </div>
            );
        }

        // --- 2. EXPANDED VIEW: FULL DETAILS ---
        return (
            <div className={`mt-3 rounded-2xl overflow-hidden bg-[#1c1c1e] border border-white/10 animate-in zoom-in-95 duration-300 relative`}>
                {/* Close/Collapse Button */}
                <button 
                    onClick={(e) => { e.stopPropagation(); setShowFullDetails(false); }}
                    className="absolute top-2 right-2 z-20 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-md hover:bg-black/60 transition-colors"
                >
                    <span className="material-symbols-outlined text-sm">close_fullscreen</span>
                </button>

                {/* Top Card: Identity */}
                <div className={`relative p-5 bg-gradient-to-br ${testData.colorTheme || 'from-gray-800 to-black'}`}>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="relative z-10 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl border border-white/30 shadow-lg">
                            {testData.badgeIcon}
                        </div>
                        <div className="flex-1">
                             <div className="inline-block px-2 py-0.5 bg-black/30 backdrop-blur-sm rounded text-[9px] font-bold text-white/90 uppercase tracking-wider mb-1">
                                {testData.testName}
                             </div>
                             <h3 className="text-2xl font-black italic text-white leading-none">{testData.resultLabel}</h3>
                        </div>
                    </div>
                </div>

                {/* Bottom Card: Analysis & Dashboard */}
                <div className="p-5">
                    {/* Dashboard: Radar + Bars */}
                    <div className="bg-[#121212] rounded-xl p-3 border border-white/5 mb-4 flex gap-2">
                        {/* Radar */}
                        <div className="w-[40%] flex flex-col items-center justify-center border-r border-white/5 pr-2">
                            {renderRadarChart(testData.dimensions?.map(d => d.value))}
                            <span className="text-[9px] text-gray-500 font-mono mt-1">ATTR RADAR</span>
                        </div>
                        
                        {/* Bars (Core Ingredients) */}
                        <div className="w-[60%] flex flex-col justify-center gap-2 pl-1">
                             {testData.coreIngredients?.map((item, idx) => (
                                 <div key={idx}>
                                    <div className="flex justify-between text-[9px] mb-1 font-medium">
                                        <span className="text-gray-400">{item.label}</span>
                                        <span className="text-brand-green font-mono">{item.value}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full bg-gradient-to-r ${testData.colorTheme || 'from-gray-500 to-gray-300'}`} 
                                            style={{ width: `${item.value}%` }}
                                        ></div>
                                    </div>
                                 </div>
                             )) || (
                                 <p className="text-[10px] text-gray-500 text-center">No ingredient data</p>
                             )}
                        </div>
                    </div>

                    {/* Microscope */}
                    <div>
                         <h4 className="text-xs font-bold text-brand-green mb-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">biotech</span>
                            人格显微镜
                         </h4>
                         <p className="text-xs text-gray-300 leading-relaxed text-justify">
                             {testData.resultDescription}
                         </p>
                    </div>

                    <div className="pt-3 border-t border-white/5 flex justify-between items-center mt-3">
                        <span className="text-[10px] text-gray-500">Generated by iOATH Lab</span>
                        <div className="flex gap-2">
                             <span className="px-2 py-1 bg-white/5 rounded text-[9px] text-gray-400">#支配欲</span>
                             <span className="px-2 py-1 bg-white/5 rounded text-[9px] text-gray-400">#控制</span>
                        </div>
                    </div>
                </div>
            </div>
        );

      default:
        return null;
    }
  };

  return (
    <article className="flex flex-col mb-6 bg-[#121212] rounded-3xl p-4 border border-white/5 shadow-black/50 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={user.avatarUrl} 
              alt={user.username}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10" 
            />
          </div>
          
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="text-white text-[15px] font-bold">{user.username}</span>
              {/* Specialized Tag for Personality */}
              {user.personalityTag && (
                <span className="px-1.5 py-[1px] bg-brand-green/20 border border-brand-green/30 text-brand-green text-[10px] font-bold rounded flex items-center tracking-wide uppercase">
                  {user.personalityTag}
                </span>
              )}
            </div>
            <span className="text-gray-500 text-[11px]">{timeAgo}</span>
          </div>
        </div>
        
        <button className="text-gray-500">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>

      {/* Content Text (Only if standard post, or if unlocked paid post has descriptive text) */}
      {content && type !== PostType.QUOTE && (
        <p className="mt-3 text-[15px] leading-relaxed text-gray-200 font-normal">
          {content}
        </p>
      )}

      {/* Render Media / Special Cards */}
      {renderContent()}

      {/* Action Bar */}
      <div className="flex items-center justify-between mt-4 text-gray-400">
         <div className="flex gap-5">
            <button className="flex items-center gap-1.5 hover:text-brand-green transition-colors">
                <span className={`material-symbols-outlined ${stats.isLiked ? 'filled text-red-500' : ''}`} style={{ fontSize: '22px' }}>favorite</span>
                <span className="text-xs">{stats.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>chat_bubble</span>
                <span className="text-xs">{stats.comments}</span>
            </button>
         </div>
         <button className="hover:text-white transition-colors">
             <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>share</span>
         </button>
      </div>
    </article>
  );
};

export default PostItem;
