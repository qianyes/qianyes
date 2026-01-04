
import React from 'react';

interface BottomNavProps {
  onOpenCreate: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ onOpenCreate }) => {
  return (
    // Fixed container
    <nav className="fixed bottom-0 left-0 right-0 mx-auto w-full max-w-[430px] z-50">
      
      {/* Blur Background Layer */}
      <div className="absolute inset-0 bg-[#000000]/90 backdrop-blur-2xl border-t border-white/10"></div>

      {/* Content Container */}
      <div className="relative flex justify-between items-center px-6 h-[60px] pb-safe-bottom box-content">
        {/* Home - Active */}
        <button className="flex flex-col items-center justify-center gap-1 w-12 text-brand-green group">
          <span className="material-symbols-outlined filled group-active:scale-90 transition-transform" style={{ fontSize: '26px' }}>home</span>
          <span className="text-[10px] font-medium">广场</span>
        </button>

        {/* Search/Discover */}
        <button className="flex flex-col items-center justify-center gap-1 w-12 text-gray-500 hover:text-white transition-colors group">
          <span className="material-symbols-outlined group-active:scale-90 transition-transform" style={{ fontSize: '26px' }}>explore</span>
          <span className="text-[10px] font-medium">发现</span>
        </button>
        
        {/* Floating Add Button - Trigger Creation */}
        <div className="relative -top-3">
          <button 
            onClick={onOpenCreate}
            className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-brand-green text-black shadow-[0_4px_20px_rgba(57,229,61,0.4)] transform hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '30px', fontWeight: 600 }}>add</span>
          </button>
        </div>

        {/* Message */}
        <button className="flex flex-col items-center justify-center gap-1 w-12 text-gray-500 hover:text-white transition-colors relative group">
          <div className="relative">
            <span className="material-symbols-outlined group-active:scale-90 transition-transform" style={{ fontSize: '26px' }}>chat_bubble</span>
            <div className="absolute -top-0.5 -right-1 w-2.5 h-2.5 bg-accent-red rounded-full border-2 border-[#121212]"></div>
          </div>
          <span className="text-[10px] font-medium">消息</span>
        </button>

        {/* Profile */}
        <button className="flex flex-col items-center justify-center gap-1 w-12 text-gray-500 hover:text-white transition-colors group">
          <span className="material-symbols-outlined group-active:scale-90 transition-transform" style={{ fontSize: '26px' }}>person</span>
          <span className="text-[10px] font-medium">我的</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
