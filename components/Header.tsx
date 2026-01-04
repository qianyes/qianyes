
import React from 'react';

const CATEGORIES = ['关注', '推荐', '解惑', '情感', '穿搭'];

const Header: React.FC = () => {
  return (
    // Fixed Header
    // Changed pt-safe-top to pt-[max(env(safe-area-inset-top),50px)] to ensure content clears the dynamic island on the desktop simulator
    <header className="fixed top-0 left-0 right-0 mx-auto w-full max-w-[430px] z-40 bg-black/80 backdrop-blur-xl transition-all duration-300 border-b border-white/5">
      <div className="pt-[max(env(safe-area-inset-top),50px)]">
        <div className="flex items-center justify-between px-4 h-[56px]">
          {/* Navigation Tabs */}
          <nav className="flex items-baseline gap-6">
            {CATEGORIES.map((cat, index) => (
              <button 
                key={index}
                className={`text-[17px] transition-colors relative ${
                  index === 1 
                    ? 'font-bold text-brand-green' 
                    : 'font-medium text-gray-400 hover:text-white'
                }`}
              >
                {cat}
                {index === 1 && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-brand-green rounded-full shadow-[0_0_10px_rgba(57,229,61,0.5)]"></div>
                )}
              </button>
            ))}
          </nav>

          {/* Version Indicator (Replaced Search) */}
          <div className="flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse"></span>
            <span className="text-[10px] font-mono text-brand-green tracking-widest border border-brand-green/30 px-1.5 py-0.5 rounded">
              v.3.0
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
