
import React, { useState, useRef, useEffect } from 'react';
import { PostData, PostType } from '../types';
import { EXPLORE_TESTS } from '../constants';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: PostData) => void;
  myIdentity: { badge: string; tag: string } | null;
  preSelectedTestId?: string | null; // New prop for direct flow
}

// Simulated User Progress
const USER_CARD_STATUS: Record<string, { status: 'OWNED' | 'NOT_OWNED' | 'LOCKED', result?: string }> = {
    't1': { status: 'OWNED', result: '🚩 危险迷人' }, // Changed from "Red Flag" to something slightly softer but still on theme
    't4': { status: 'OWNED', result: '🔮 靛蓝气场' }, 
    't7': { status: 'LOCKED' }, 
    't5': { status: 'NOT_OWNED' }, 
};

// Platform Prices
const TEST_PLATFORM_PRICES: Record<string, number> = {
    't7': 6.00, 
    't5': 0, 
    't1': 0,
    't4': 0,
};

const CATEGORIES = [
    { id: 'SQUARE', label: '广场', icon: 'public' },
    { id: 'ASK', label: '解惑', icon: 'help_center' }, // Q&A
    { id: 'EMOTION', label: '情感', icon: 'favorite' },
    { id: 'OOTD', label: '穿搭', icon: 'checkroom' },
];

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, onSubmit, myIdentity, preSelectedTestId }) => {
  const [content, setContent] = useState('');
  const [activeTab, setActiveTab] = useState<'SELL' | 'NORMAL'>('NORMAL');
  
  // Sell Mode State
  const [price, setPrice] = useState(3);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  
  // Normal Mode State
  const [images, setImages] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('SQUARE');
  const [bounty, setBounty] = useState(1);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Effect: Handle opening state and pre-selection
  useEffect(() => {
    if (isOpen) {
        if (preSelectedTestId) {
            // Flow: Coming directly from Test Result
            setActiveTab('SELL');
            setSelectedCardId(preSelectedTestId);
            setContent('这是我的隐藏属性报告，准确率惊人... 想看看我们有多匹配吗？ 🔒'); // Auto-fill catchy text
        } else {
            // Flow: Normal '+' click -> ONLY NORMAL MODE
            setActiveTab('NORMAL');
            setContent('');
            setSelectedCardId(null);
            // Focus text area if normal
            setTimeout(() => textareaRef.current?.focus(), 100);
        }
    }
  }, [isOpen, preSelectedTestId]);

  if (!isOpen) return null;

  const estimatedProfit = (price * 0.3).toFixed(2);

  // Mock adding an image
  const handleAddImage = () => {
    if (images.length >= 9) return;
    const mockImages = [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1620407421307-e67c8702b85e?q=80&w=200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=200&auto=format&fit=crop'
    ];
    const randomImg = mockImages[Math.floor(Math.random() * mockImages.length)];
    setImages([...images, randomImg]);
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (activeTab === 'NORMAL' && !content.trim()) return;
    if (activeTab === 'SELL' && (!content.trim() || !selectedCardId)) return;

    setIsSubmitting(true);

    const selectedTestItem = EXPLORE_TESTS.find(t => t.id === selectedCardId);
    const userStatus = selectedCardId ? USER_CARD_STATUS[selectedCardId] : null;
    const categoryLabel = CATEGORIES.find(c => c.id === selectedCategory)?.label || '广场';

    setTimeout(() => {
        const newPost: PostData = {
            id: `new-${Date.now()}`,
            user: {
                username: 'User_Current (我)',
                avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop',
                isVerified: true,
                personalityTag: myIdentity?.tag || 'Switch',
                badgeIcon: myIdentity?.badge || '🦊'
            },
            type: activeTab === 'SELL' ? PostType.TEST_RESULT : (images.length > 0 ? PostType.IMAGE : PostType.QUOTE),
            timeAgo: '刚刚',
            content: content,
            stats: { likes: 0, comments: 0, unlocks: 0 },
            
            // Normal Mode Fields
            ...(activeTab === 'NORMAL' ? {
                images: images.length > 0 ? images : undefined,
                tags: [categoryLabel],
                extraBadge: selectedCategory === 'ASK' ? `悬赏 ${bounty} 金币` : undefined,
                bounty: selectedCategory === 'ASK' ? bounty : undefined,
            } : {}),

            // Sell Mode Fields
            ...(activeTab === 'SELL' && selectedTestItem ? {
                price: price,
                isLocked: true,
                testData: {
                    testName: selectedTestItem.title,
                    resultLabel: userStatus?.result || '隐藏结果', 
                    resultDescription: '解锁后查看详细属性雷达与匹配建议。',
                    badgeIcon: '🔒', 
                    colorTheme: selectedTestItem.gradient, 
                    allowMatch: true,
                    // Mocking dimensions for the radar chart in the post
                    dimensions: [
                        { label: '情绪', value: Math.floor(Math.random() * 80) + 20 },
                        { label: '独立', value: Math.floor(Math.random() * 80) + 20 },
                        { label: '控制', value: Math.floor(Math.random() * 80) + 20 },
                        { label: '安全', value: Math.floor(Math.random() * 80) + 20 },
                        { label: '社交', value: Math.floor(Math.random() * 80) + 20 }
                    ],
                    // Mocking core ingredients for the dashboard
                    coreIngredients: [
                        { label: '责任感', value: Math.floor(Math.random() * 40) + 60 },
                        { label: '控制欲', value: Math.floor(Math.random() * 40) + 60 },
                        { label: '情绪稳定', value: Math.floor(Math.random() * 40) + 60 }
                    ]
                }
            } : {})
        };

        onSubmit(newPost);
        
        // Reset States
        setContent('');
        setSelectedCardId(null);
        setImages([]);
        setSelectedCategory('SQUARE');
        setBounty(1);
        setIsSubmitting(false);
        onClose();
    }, 800);
  };

  const maxChars = activeTab === 'SELL' ? 100 : 500;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center font-display">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
        
        {/* Modal Sheet */}
        <div className="relative w-full max-w-[430px] bg-[#1c1c1e] rounded-t-3xl border-t border-white/10 p-6 animate-in slide-in-from-bottom duration-300 pb-safe-bottom max-h-[92vh] overflow-y-auto no-scrollbar flex flex-col">
            
            {/* Handle Bar */}
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6 shrink-0"></div>

            {/* Header: Dynamic based on mode */}
            {preSelectedTestId ? (
                // MODE: SELL (Triggered by Test Result)
                <div className="mb-6 flex items-center gap-2 text-brand-green animate-in slide-in-from-left-2">
                    <span className="material-symbols-outlined filled">visibility</span>
                    <span className="text-lg font-bold text-white">展示卡牌</span>
                </div>
            ) : (
                // MODE: NORMAL (Triggered by + Button)
                <div className="mb-6 flex items-center gap-2 text-white animate-in slide-in-from-left-2">
                     <span className="material-symbols-outlined">edit_note</span>
                     <span className="text-lg font-bold">发布动态</span>
                </div>
            )}

            {/* === CONTENT INPUT AREA === */}
            <div className="relative mb-4 flex-1">
                <textarea
                    ref={textareaRef}
                    value={content}
                    maxLength={maxChars}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={activeTab === 'SELL' ? "写一句最能勾起好奇心的导语 (100字以内)..." : "分享此刻的想法..."}
                    className={`w-full bg-[#121212] rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-1 focus:ring-brand-green/50 border border-white/5 text-[15px] leading-relaxed 
                        ${activeTab === 'SELL' ? 'h-24' : 'h-32 focus:h-48 transition-all duration-300'}
                    `}
                />
                <div className={`absolute bottom-3 right-3 text-xs font-mono transition-colors ${content.length >= maxChars ? 'text-red-500' : 'text-gray-600'}`}>
                    {content.length}/{maxChars}
                </div>
            </div>

            {/* === NORMAL MODE TOOLS === */}
            {activeTab === 'NORMAL' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col gap-4 mb-2">
                    {/* Image Picker */}
                    <div className="flex flex-wrap gap-2">
                        {images.map((img, idx) => (
                            <div key={idx} className="relative w-[30%] aspect-square rounded-xl overflow-hidden group">
                                <img src={img} className="w-full h-full object-cover" />
                                <button 
                                    onClick={() => handleRemoveImage(idx)}
                                    className="absolute top-1 right-1 w-5 h-5 bg-black/50 rounded-full text-white flex items-center justify-center backdrop-blur-sm"
                                >
                                    <span className="material-symbols-outlined text-xs">close</span>
                                </button>
                            </div>
                        ))}
                        {images.length < 9 && (
                            <button 
                                onClick={handleAddImage}
                                className="w-[30%] aspect-square rounded-xl bg-[#121212] border border-dashed border-white/20 flex flex-col items-center justify-center text-gray-500 hover:text-white hover:border-white/50 transition-colors"
                            >
                                <span className="material-symbols-outlined text-2xl mb-1">add_photo_alternate</span>
                                <span className="text-[10px]">添加图片</span>
                                <span className="text-[9px] text-gray-600">{images.length}/9</span>
                            </button>
                        )}
                    </div>

                    {/* Category Selection */}
                    <div>
                         <label className="text-gray-400 text-xs font-bold mb-2 block ml-1">发布到</label>
                         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`
                                        flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border
                                        ${selectedCategory === cat.id 
                                            ? 'bg-white text-black border-white' 
                                            : 'bg-[#121212] text-gray-400 border-white/10 hover:border-white/30'}
                                    `}
                                >
                                    <span className={`material-symbols-outlined text-sm ${selectedCategory === cat.id ? 'filled' : ''}`}>{cat.icon}</span>
                                    {cat.label}
                                </button>
                            ))}
                         </div>
                    </div>

                    {/* Bounty Slider */}
                    {selectedCategory === 'ASK' && (
                        <div className="bg-[#2a2a2c] rounded-xl p-3 border border-yellow-500/30 animate-in fade-in slide-in-from-top-2">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-1.5 text-yellow-500">
                                    <span className="material-symbols-outlined text-sm filled">monetization_on</span>
                                    <span className="text-xs font-bold">设置悬赏金币</span>
                                </div>
                                <span className="text-sm font-black text-yellow-400">{bounty}</span>
                            </div>
                            <input 
                                type="range" 
                                min="1" max="9" step="1"
                                value={bounty}
                                onChange={(e) => setBounty(parseInt(e.target.value))}
                                className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                            />
                            <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[10px]">info</span>
                                采纳满意答案后，赏金将自动发放给对方。
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* === SELL MODE OPTIONS === */}
            {activeTab === 'SELL' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-6 mb-2">
                    
                    {/* 1. Select Card (Hidden if pre-selected to simplify view) */}
                    {!preSelectedTestId && (
                        <div>
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3 ml-1 flex items-center justify-between">
                                <span>我的卡牌库</span>
                                <span className="text-[10px] text-brand-green bg-brand-green/10 px-2 py-0.5 rounded">
                                    已拥有 {Object.values(USER_CARD_STATUS).filter(s => s.status === 'OWNED').length} 张
                                </span>
                            </h3>
                            
                            <div className="grid grid-cols-2 gap-3 max-h-[350px] overflow-y-auto no-scrollbar p-2">
                                {EXPLORE_TESTS.map((item, index) => {
                                    const userStatus = USER_CARD_STATUS[item.id] || { status: 'NOT_OWNED' };
                                    const isOwned = userStatus.status === 'OWNED';
                                    const isSelected = selectedCardId === item.id;
                                    const platformPrice = TEST_PLATFORM_PRICES[item.id] || 6;

                                    return (
                                        <div 
                                            key={item.id}
                                            onClick={() => {
                                                if (isOwned) setSelectedCardId(item.id);
                                                else {
                                                    alert(`引导付费流程：支付 ¥${platformPrice} 进行测试`);
                                                }
                                            }}
                                            className={`relative h-32 rounded-2xl transition-all duration-300 group overflow-hidden ${
                                                isSelected
                                                    ? 'ring-2 ring-brand-green shadow-[0_0_20px_rgba(57,229,61,0.3)] scale-[1.02] z-10'
                                                    : 'hover:scale-[1.01] z-0'
                                            } ${
                                                !isOwned ? 'grayscale-[0.3]' : ''
                                            }`}
                                        >
                                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} ${isOwned ? 'opacity-100' : 'opacity-60'}`}></div>
                                            <div className="absolute -bottom-6 -right-6 text-black/20 z-0 pointer-events-none transform -rotate-12">
                                                <span className="material-symbols-outlined" style={{ fontSize: '80px' }}>
                                                    {item.icon}
                                                </span>
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-0"></div>

                                            <div className="absolute inset-0 p-3 flex flex-col justify-between z-10">
                                                <div className="flex justify-between items-start">
                                                    {isOwned ? (
                                                        <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                                                            <span className="material-symbols-outlined text-brand-green text-[12px]">check_circle</span>
                                                            <span className="text-[9px] font-bold text-white">已拥有</span>
                                                        </div>
                                                    ) : (
                                                         <div className="flex items-center gap-1 bg-red-500/90 backdrop-blur-md px-2 py-1 rounded-lg shadow-lg">
                                                            <span className="material-symbols-outlined text-white text-[12px] animate-pulse">local_fire_department</span>
                                                            <span className="text-[9px] font-bold text-white">HOT</span>
                                                        </div>
                                                    )}

                                                    {isSelected && (
                                                        <div className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center shadow-lg animate-in zoom-in">
                                                            <span className="material-symbols-outlined text-black text-xs font-bold">check</span>
                                                        </div>
                                                    )}
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-1.5 mb-1 opacity-80">
                                                         <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center bg-white/20`}>
                                                            <span className="material-symbols-outlined text-[9px] text-white">{item.icon}</span>
                                                         </div>
                                                         <span className="text-[8px] font-bold text-white/90 uppercase tracking-wider">{item.category}</span>
                                                    </div>
                                                    
                                                    <h4 className="text-white font-bold text-xs leading-tight mb-2 line-clamp-2 drop-shadow-md">
                                                        {item.title}
                                                    </h4>

                                                    {isOwned ? (
                                                        <div className="text-[9px] text-gray-300 font-mono flex items-center gap-1">
                                                            <span>可展示</span>
                                                            <span className="material-symbols-outlined text-[10px]">arrow_right_alt</span>
                                                        </div>
                                                    ) : (
                                                        <button className="w-full py-1.5 bg-black/90 border border-brand-green/30 text-brand-green text-[9px] font-bold rounded shadow-lg flex items-center justify-center gap-1 hover:bg-black transition-colors">
                                                            <span>¥{platformPrice} 解锁</span>
                                                            <span className="material-symbols-outlined text-[9px]">lock_open</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            {!isOwned && <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* 2. Price Slider & Profit */}
                    <div className="bg-[#121212] rounded-xl p-4 border border-white/5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-400 text-sm font-medium">设置查看门槛</span>
                            <div className="text-right">
                                <span className="text-xl font-bold text-white">¥ {price}.00</span>
                            </div>
                        </div>
                        <input 
                            type="range" 
                            min="1" max="10" step="1"
                            value={price}
                            onChange={(e) => setPrice(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-green"
                        />
                        <div className="flex justify-between mt-2 text-[10px] text-gray-500 mb-2">
                            <span>¥1</span>
                            <span>¥10</span>
                        </div>

                        <div className="text-center h-4 mb-3">
                            {price <= 3 && (
                                <span className="inline-flex items-center gap-1 text-[10px] text-brand-green font-medium animate-in fade-in">
                                    <span className="material-symbols-outlined text-[12px]">lightbulb</span>
                                    低门槛：更多人查看匹配度
                                </span>
                            )}
                            {price > 3 && price <= 7 && (
                                <span className="inline-flex items-center gap-1 text-[10px] text-orange-400 font-medium animate-in fade-in">
                                    <span className="material-symbols-outlined text-[12px]">trending_up</span>
                                    黄金区间：筛选同频灵魂
                                </span>
                            )}
                            {price > 7 && (
                                <span className="inline-flex items-center gap-1 text-[10px] text-red-400 font-bold animate-in fade-in">
                                    <span className="material-symbols-outlined text-[12px]">favorite</span>
                                    只有真爱才会解锁
                                </span>
                            )}
                        </div>
                        
                        <div className="flex items-center justify-between bg-brand-green/10 rounded-lg px-3 py-2 border border-brand-green/20">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-brand-green text-base">savings</span>
                                <span className="text-xs text-brand-green font-bold">解锁奖励 (30%)</span>
                            </div>
                            <span className="text-sm font-mono font-bold text-brand-green">
                                +{estimatedProfit} 金币
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 mb-4 mt-auto">
                 <button 
                    onClick={onClose}
                    className="px-6 py-3 rounded-xl bg-white/5 text-gray-300 font-bold text-sm"
                 >
                    取消
                 </button>
                 <button 
                    onClick={handleSubmit}
                    disabled={activeTab === 'SELL' ? (!content || !selectedCardId) : !content || isSubmitting}
                    className="flex-1 py-3 rounded-xl bg-white text-black font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                 >
                    {isSubmitting && <span className="material-symbols-outlined animate-spin text-lg">sync</span>}
                    {activeTab === 'SELL' ? '展示卡牌' : '发布动态'}
                 </button>
            </div>

        </div>
    </div>
  );
};

export default CreatePostModal;
