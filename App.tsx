
import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import PostItem from './components/PostItem';
import TestModal from './components/TestModal';
import CreatePostModal from './components/CreatePostModal';
import DiscoveryHub from './components/DiscoveryHub';
import { POSTS } from './constants';
import { PostData, PostType } from './types';

const App: React.FC = () => {
  const [isTestOpen, setIsTestOpen] = useState(false);
  const [activeTestId, setActiveTestId] = useState<string | null>(null); // Track which test is being taken
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  
  // New state to pass the test ID from TestModal to CreatePostModal
  const [preSelectedTestId, setPreSelectedTestId] = useState<string | null>(null);
  
  // State for posts to allow dynamic addition
  const [posts, setPosts] = useState<PostData[]>(POSTS);
  const [myIdentity, setMyIdentity] = useState<{ badge: string; tag: string } | null>(null);

  // New: Track which tests the user has already taken (Mock IDs)
  // We assume the user has NOT taken 't1' (Red Flag) yet to demonstrate the flow.
  const [myTakenTests, setMyTakenTests] = useState<string[]>([]); 

  const handleSyncSuccess = (badge: string, tag: string) => {
    setMyIdentity({ badge, tag });
    // When test is synced/finished, mark the current active test as "taken"
    if (activeTestId) {
        setMyTakenTests(prev => [...prev, activeTestId]);
        setActiveTestId(null);
    }
  };

  const handleCreatePost = (newPost: PostData) => {
    // Prepend new post to the list
    setPosts([newPost, ...posts]);
  };

  // Handler for the new "Sell immediately after test" flow
  const handleSellFromTest = (testId: string) => {
    setIsTestOpen(false);       // Close Test Modal
    setPreSelectedTestId(testId); // Tell Create Modal which card to select
    setIsCreateOpen(true);      // Open Create Modal
  };

  const handleOpenCreateNormal = () => {
    setPreSelectedTestId(null); // Clear any pre-selection so it defaults to Normal
    setIsCreateOpen(true);
  };

  // Handler for taking a test via the PostItem "Get Identity" button
  const handleTakeTestFromPost = (testId: string) => {
      setActiveTestId(testId);
      setIsTestOpen(true);
  };

  const handleOpenGeneralTest = () => {
      setActiveTestId('t_general'); // Default or generic ID
      setIsTestOpen(true);
  };

  return (
    // Main App Container
    <div className="relative w-full h-full flex flex-col bg-black text-white font-display overflow-hidden">
      
      <Header />
      
      {/* Scrollable Content Area */}
      <main className="flex-1 w-full overflow-y-auto no-scrollbar pt-[calc(max(env(safe-area-inset-top),50px)+60px)] pb-28 px-4 scroll-smooth">
        
        {/* SECTION: Identity Banner */}
        <div 
          onClick={handleOpenGeneralTest}
          className="mb-6 relative w-full bg-gradient-to-r from-[#0f1e11] to-[#050505] rounded-3xl border border-brand-green/30 p-5 overflow-hidden group cursor-pointer shadow-lg shadow-brand-green/5"
        >
           <div className="relative z-10">
              <span className="inline-block px-2 py-1 bg-brand-green text-black text-[10px] font-black uppercase rounded mb-3 tracking-wider">
                ioath Identity
              </span>
              <h2 className="text-2xl font-bold text-white italic leading-tight">
                测测你的隐藏<br/>
                <span className="text-brand-green">BDSM 属性人格</span>
              </h2>
              <div className="mt-4 flex items-center gap-2 text-gray-400 group-hover:text-brand-green transition-colors">
                 <span className="text-xs font-medium">立即开始</span>
                 <div className="h-[1px] w-8 bg-current"></div>
              </div>
           </div>
           {/* Lightning Icon Decor */}
           <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-green opacity-80 mix-blend-screen">
              <span className="material-symbols-outlined" style={{ fontSize: '64px', fontVariationSettings: "'FILL' 0, 'wght' 200" }}>bolt</span>
           </div>
           <div className="absolute inset-0 bg-brand-green/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>

        {/* SECTION: Discovery Hub */}
        <DiscoveryHub />

        {/* SECTION: Feed */}
        <h3 className="text-white font-bold text-lg mb-3 tracking-tight flex items-center justify-between">
            <span>广场动态</span>
            {/* Simple balance display mock */}
            <span className="text-xs font-mono text-brand-green bg-brand-green/10 px-2 py-1 rounded-md">¥ 88.50</span>
        </h3>
        
        <div className="flex flex-col gap-0">
            {posts.map((post) => (
               <PostItem 
                key={post.id} 
                post={post} 
                userHasTakenTest={post.testData?.testId ? myTakenTests.includes(post.testData.testId) : false}
                onTakeTest={handleTakeTestFromPost}
               />
            ))}
        </div>
      </main>

      <BottomNav onOpenCreate={handleOpenCreateNormal} />
      
      <TestModal 
        isOpen={isTestOpen} 
        onClose={() => setIsTestOpen(false)} 
        onSyncSuccess={handleSyncSuccess}
        onSellTest={handleSellFromTest} 
        activeTestId={activeTestId}
      />

      <CreatePostModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreatePost}
        myIdentity={myIdentity}
        preSelectedTestId={preSelectedTestId} 
      />
    </div>
  );
};

export default App;
