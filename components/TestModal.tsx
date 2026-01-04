
import React, { useState, useEffect } from 'react';
import { TEST_QUESTIONS, TEST_RESULTS, ResultType, RADAR_LABELS } from '../constants';

interface TestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSyncSuccess: (badge: string, tag: string) => void;
  onSellTest: (testId: string) => void; // New prop to trigger sell flow
  activeTestId?: string | null; // New prop to know which test is being taken
}

const TestModal: React.FC<TestModalProps> = ({ isOpen, onClose, onSyncSuccess, onSellTest, activeTestId }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<ResultType | null>(null);
  
  // Animation States
  const [isSyncing, setIsSyncing] = useState(false);
  const [synced, setSynced] = useState(false);
  const [showBadgeAnimation, setShowBadgeAnimation] = useState(false);

  // Load from local storage on mount (optional, here we just reset for demo)
  useEffect(() => {
    if (isOpen) {
      // You could check localStorage here to resume a session
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentQuestion = TEST_QUESTIONS[currentQuestionIndex];
  // Ensure progress never exceeds 100% and handles 0 index correctly visually
  const progress = ((currentQuestionIndex + 1) / TEST_QUESTIONS.length) * 100;

  const handleAnswer = (optionLabel: string) => {
    const newAnswers = [...answers, optionLabel];
    setAnswers(newAnswers);

    if (currentQuestionIndex < TEST_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 300); // Slightly longer delay to enjoy the click animation
    } else {
      calculateResult(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
        // Go back one step
        setCurrentQuestionIndex(prev => prev - 1);
        // Remove the last answer
        setAnswers(prev => prev.slice(0, -1));
    } else {
        // If at start, close the modal
        onClose();
    }
  };

  const calculateResult = (finalAnswers: string[]) => {
    // In a real app, calculate based on answers. Here we random.
    const randomIndex = Math.floor(Math.random() * TEST_RESULTS.length);
    const selectedResult = TEST_RESULTS[randomIndex];
    setResult(selectedResult);
    
    // Save to Local Storage immediately upon completion
    localStorage.setItem('ioath_last_result', JSON.stringify(selectedResult));
    localStorage.setItem('ioath_last_test_date', new Date().toISOString());
  };

  const handleRetake = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setResult(null);
    setIsSyncing(false);
    setSynced(false);
    setShowBadgeAnimation(false);
    // Clear local result if needed, or keep history
  };

  const handleAuthorize = () => {
    if (!result) return;
    setIsSyncing(true);
    
    // Simulate Network/Processing Delay
    setTimeout(() => {
        setIsSyncing(false);
        setSynced(true);
        // Show Badge Pop-up
        setShowBadgeAnimation(true);
        
        // Notify parent component (App.tsx) about the new identity
        const simpleTag = result.id; 
        onSyncSuccess(result.badgeIcon, simpleTag);
    }, 2500);
  };

  // Trigger the sell flow
  const handleSellClick = () => {
      // Use the active ID if available, otherwise default to 't1' for demo
      onSellTest(activeTestId || 't1'); 
  };

  // Helper to draw Radar Chart (Pentagon) using SVG
  const renderRadarChart = (values: number[]) => {
    // Adjusted geometry for larger view
    const size = 60; 
    const centerX = 80; 
    const centerY = 85; 
    const angleStep = (Math.PI * 2) / 5;
    
    // Calculate points for the data polygon
    const points = values.map((val, i) => {
      const angle = i * angleStep - Math.PI / 2; // Start from top
      const r = (val / 100) * size;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');

    // Calculate background webs (20%, 40%, 60%, 80%, 100%)
    const webs = [20, 40, 60, 80, 100].map(p => {
       const pts = Array(5).fill(0).map((_, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const r = (p / 100) * size;
          const x = centerX + r * Math.cos(angle);
          const y = centerY + r * Math.sin(angle);
          return `${x},${y}`;
       }).join(' ');
       return <polygon key={p} points={pts} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />;
    });

    // Labels
    const labels = RADAR_LABELS.map((label, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = size + 18; 
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        return (
            <text 
                key={i} x={x} y={y} 
                fill="#9ca3af" fontSize="11" fontWeight="600"
                textAnchor="middle" dominantBaseline="middle"
            >
                {label}
            </text>
        );
    });

    return (
        <svg width="160" height="160" viewBox="0 0 160 160" className="mx-auto block overflow-visible">
            {webs}
            <polygon points={points} fill="rgba(255, 255, 255, 0.2)" stroke="#fff" strokeWidth="2" />
            {labels}
        </svg>
    );
  };

  // --- RESULT VIEW (Soul Analysis) ---
  if (result) {
    return (
      <div className="fixed inset-0 z-[100] bg-black text-white overflow-y-auto no-scrollbar font-display mx-auto max-w-[430px] border-x border-[#333]">
        <div className="relative w-full min-h-full flex flex-col bg-black pb-48">
           
           {/* Top Bar */}
           <div className="sticky top-0 z-50 flex justify-between items-center px-6 pt-[max(env(safe-area-inset-top),50px)] pb-3 bg-black/90 backdrop-blur-md border-b border-white/5 shadow-sm">
              <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 active:bg-white/20 transition-colors">
                <span className="material-symbols-outlined text-white text-xl">close</span>
              </button>
              <span className="text-sm font-black tracking-[0.1em] text-brand-green uppercase">iOATH LAB</span>
              <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 active:bg-white/20 transition-colors">
                <span className="material-symbols-outlined text-white text-xl">share</span>
              </button>
           </div>

           {/* Content Area */}
           <div className="px-5 pt-4 flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-8 duration-700">
              
              <h1 className="text-2xl font-bold text-center text-[#e879f9] drop-shadow-[0_0_15px_rgba(232,121,249,0.3)] tracking-tight mb-1">
                Soul Analysis
              </h1>

              {/* CARD 1: Identity Card (Height matched to dashboard, Horizontal Layout) */}
              <div className={`relative w-full h-[160px] rounded-3xl overflow-hidden bg-gradient-to-br ${result.colorTheme} p-6 shadow-2xl ring-1 ring-white/10`}>
                 <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]"></div>
                 {/* Decorative Circle */}
                 <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

                 <div className="relative z-10 flex flex-row items-center gap-6 h-full">
                    {/* Big Icon */}
                    <div className="flex-shrink-0 w-24 h-24 rounded-full bg-white/20 backdrop-blur-md shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center border border-white/30 text-[4rem]">
                        {result.badgeIcon}
                    </div>
                    <div className="flex flex-col items-start justify-center min-w-0 flex-1 h-full">
                        <div className="inline-block px-3 py-1 rounded-md bg-black/30 backdrop-blur-md border border-white/10 mb-2">
                            <span className="text-[11px] font-bold text-white/90 tracking-widest uppercase">{result.typeId}</span>
                        </div>
                        <h2 className="text-3xl font-black italic text-white leading-none drop-shadow-md mb-2">{result.title}</h2>
                        <p className="text-sm font-mono text-white/80 truncate w-full">{result.englishTitle}</p>
                    </div>
                 </div>
              </div>

              {/* CARD 2: Attribute Dashboard (Height matched to 160px) */}
              <div className="w-full h-[160px] bg-[#121212] rounded-3xl p-5 border border-white/10 shadow-lg flex flex-col justify-center">
                 <div className="flex items-center gap-2 mb-1 px-1 absolute top-4 left-5">
                    <span className="material-symbols-outlined text-purple-400 text-lg">hexagon</span>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Radar & Core</h3>
                 </div>
                 
                 <div className="flex flex-row items-center gap-4 h-full pt-4">
                    {/* Radar Chart Area */}
                    <div className="w-[45%] flex justify-center items-center h-full">
                        {renderRadarChart(result.radarValues)}
                    </div>
                    {/* Progress Bars Area */}
                    <div className="w-[55%] flex flex-col justify-center gap-3 pl-4 border-l border-white/5 h-[80%]">
                        {result.coreIngredients.map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-xs mb-1.5 font-medium">
                                    <span className="text-gray-300">{item.label}</span>
                                    <span className="font-bold text-purple-400 font-mono">{item.value}%</span>
                                </div>
                                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden shadow-inner">
                                    <div 
                                        className={`h-full rounded-full bg-gradient-to-r ${result.colorTheme}`} 
                                        style={{ width: `${item.value}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>
              </div>

              {/* CARD 3: Microscope (Full Width, Larger Text) */}
              <div className="w-full bg-[#121212] rounded-3xl p-6 border border-white/10 relative overflow-hidden group shadow-lg mt-2">
                 <div className="flex items-center gap-2 mb-3 relative z-10">
                    <span className="material-symbols-outlined text-blue-400 text-xl">biotech</span>
                    <h3 className="text-base font-bold text-blue-400">人格显微镜</h3>
                 </div>
                 <p className="text-[15px] text-gray-200 leading-7 relative z-10 text-justify font-normal tracking-wide">
                    {result.microscope}
                 </p>
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full pointer-events-none"></div>
              </div>

              {/* CARD 4: Match Advice (Full Width) */}
              <div className="w-full bg-[#1c1c1e] rounded-3xl p-6 border border-white/5 relative overflow-hidden shadow-lg">
                 <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-pink-500 text-xl">favorite</span>
                    <h3 className="text-base font-bold text-pink-500">最佳匹配建议</h3>
                 </div>
                 <p className="text-[15px] text-gray-200 leading-7 mb-5 font-normal tracking-wide">
                    {result.matchAdvice.desc}
                 </p>
                 <div className="bg-black/40 rounded-xl p-4 flex items-center justify-between border border-white/10 backdrop-blur-sm">
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Target Code</span>
                    <div className="flex items-center gap-2">
                        <span className={`text-base font-black bg-clip-text text-transparent bg-gradient-to-r ${result.colorTheme}`}>
                            {result.matchAdvice.targetName}
                        </span>
                        <span className="material-symbols-outlined text-white/50 text-sm">arrow_forward</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Bottom Fixed Action Area */}
           <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto px-5 pb-8 pt-6 bg-gradient-to-t from-black via-black/95 to-transparent z-50">
              {!synced ? (
                  <button 
                    onClick={handleAuthorize}
                    disabled={isSyncing}
                    className="w-full h-14 rounded-2xl bg-brand-green text-black font-bold text-lg shadow-[0_0_20px_rgba(57,229,61,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-3 relative overflow-hidden cursor-pointer"
                  >
                     {isSyncing ? (
                         <>
                            <div className="absolute inset-0 bg-white/20 animate-[pulse_1s_ease-in-out_infinite] pointer-events-none"></div>
                            <span className="material-symbols-outlined animate-spin text-xl">sync</span>
                            <span>正在同步身份磁场...</span>
                         </>
                     ) : (
                         <>
                            <span className="material-symbols-outlined text-xl">fingerprint</span>
                            <span>同步身份磁场</span>
                         </>
                     )}
                  </button>
              ) : (
                  // ACTION BUTTONS AFTER SYNC
                  <div className="flex flex-col gap-3">
                      {/* Primary Action: Sell/Post Result */}
                      <button 
                        onClick={handleSellClick}
                        className="w-full h-14 rounded-2xl bg-[#eab308] text-black font-black text-lg shadow-[0_0_20px_rgba(234,179,8,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group"
                      >
                           <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                           <span className="material-symbols-outlined text-2xl filled">monetization_on</span>
                           <span>生成卡牌并出售 (赚金币)</span>
                      </button>

                      <div className="flex gap-3">
                          <button onClick={handleRetake} className="flex-1 h-12 rounded-xl bg-[#1c1c1e] text-gray-400 font-bold text-sm border border-white/10 active:scale-95 transition-transform cursor-pointer hover:bg-white/5 hover:text-white">
                              重新测试
                          </button>
                          <button onClick={onClose} className="flex-1 h-12 rounded-xl bg-[#1c1c1e] text-gray-400 font-bold text-sm border border-white/10 active:scale-95 transition-transform cursor-pointer hover:bg-white/5 hover:text-white">
                              回到广场
                          </button>
                      </div>
                  </div>
              )}
           </div>
        </div>

        {/* Badge Animation Overlay */}
        {showBadgeAnimation && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300 cursor-pointer" onClick={() => setShowBadgeAnimation(false)}>
                <div className="flex flex-col items-center animate-in zoom-in-50 duration-500 pointer-events-none">
                    <div className="text-6xl mb-4 animate-[bounce_1s_infinite]">
                        {result.badgeIcon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">身份已激活</h3>
                    <p className="text-sm text-gray-400 mb-6">您现在可以生成专属卡牌并出售测试结果</p>
                    <div className="px-6 py-2 bg-brand-green text-black rounded-full font-bold text-sm animate-pulse">
                        Tap to Continue
                    </div>
                </div>
            </div>
        )}

      </div>
    );
  }

  // Question View
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-in slide-in-from-bottom duration-300 font-display mx-auto max-w-[430px] border-x border-[#333]">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-brand-green/20 rounded-full blur-[100px] animate-pulse"></div>
        {/* INCREASED OPACITY AND SIZE OF PURPLE GLOW */}
        <div className="absolute bottom-[-20%] right-[-20%] w-[400px] h-[400px] bg-purple-600/40 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}></div>
      </div>

      <div className="relative z-20 h-auto pb-2 flex items-center justify-between px-4 pt-[max(env(safe-area-inset-top),50px)] shrink-0">
        <button 
            onClick={handlePrevious} 
            className="text-gray-300 p-2 hover:text-white transition-colors cursor-pointer w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10"
        >
          <span className="material-symbols-outlined">
            {currentQuestionIndex > 0 ? 'arrow_back' : 'close'}
          </span>
        </button>
        <div className="px-3 py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[10px] font-bold text-brand-green tracking-[0.2em] shadow-[0_0_15px_rgba(57,229,61,0.15)]">
            {activeTestId ? `TEST ID: ${activeTestId}` : 'IDENTITY LAB'}
        </div>
        <div className="w-10"></div>
      </div>

      <div className="relative z-20 w-full h-1 bg-white/5 mt-2 shrink-0">
        <div 
           className="h-full bg-gradient-to-r from-transparent via-brand-green to-brand-green transition-all duration-500 ease-out shadow-[0_0_15px_#39e53d]"
           style={{ width: `${progress}%` }}
        ></div>
        <div className="absolute top-1/2 -translate-y-1/2 h-3 w-1 bg-white blur-[2px] transition-all duration-500 pointer-events-none" style={{ left: `${progress}%` }}></div>
      </div>

      <div className="relative z-20 flex-1 flex flex-col overflow-y-auto min-h-0 no-scrollbar">
         <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-md mx-auto w-full">
            <div className="mb-8 pl-1">
                <span className="text-brand-green/90 font-mono text-4xl font-light block mb-2 drop-shadow-[0_0_8px_rgba(57,229,61,0.6)]">
                    0{currentQuestionIndex + 1}
                    <span className="text-base text-gray-400 ml-2 align-baseline">/ {TEST_QUESTIONS.length}</span>
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold opacity-70">Analysis Sequence</span>
            </div>
            
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 leading-relaxed mb-12 tracking-wide min-h-[4rem]">
                {currentQuestion.text}
            </h2>

            <div className="flex flex-col gap-4 pb-12">
                {currentQuestion.options.map((option, idx) => (
                <button
                    key={idx}
                    onClick={() => handleAnswer(option.label)}
                    className="group relative w-full p-5 rounded-2xl bg-white/5 border border-white/10 text-left active:scale-[0.98] transition-all duration-300 overflow-hidden hover:bg-white/10 hover:border-brand-green/30 hover:shadow-[0_0_20px_rgba(57,229,61,0.1)] backdrop-blur-md cursor-pointer"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-green/0 via-brand-green/5 to-brand-green/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
                    <div className="relative z-10 flex items-center gap-4 pointer-events-none">
                        <div className="w-5 h-5 rounded-full border border-gray-600 group-hover:border-brand-green flex items-center justify-center transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                            <div className="w-2 h-2 bg-brand-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_5px_#39e53d]"></div>
                        </div>
                        <span className="text-gray-300 font-medium group-hover:text-white transition-colors text-[15px] leading-relaxed flex-1 tracking-wide">
                            {option.label}
                        </span>
                    </div>
                </button>
                ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default TestModal;
