

export enum PostType {
  IMAGE = 'IMAGE',
  QUOTE = 'QUOTE',
  GALLERY = 'GALLERY',
  GRADIENT_TEXT = 'GRADIENT_TEXT',
  TEST_RESULT = 'TEST_RESULT', // Personality test results
  MATCH_CHART = 'MATCH_CHART'  // "He-pan" / Compatibility chart
}

export interface User {
  username: string;
  avatarUrl: string;
  isVerified: boolean;
  location?: string;
  personalityTag?: string; // Text tag
  badgeIcon?: string; // New: Emoji or Icon code for the generated personality badge
}

export interface PostStats {
  likes: number;
  comments: number;
  unlocks?: number; // New: Number of people who paid to unlock
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface MatchData {
  targetUserAvatar: string;
  targetUserName: string;
  matchScore: number;
  matchCategory: string; // e.g. "Food Preference", "Toy Compatibility"
}

export interface TestData {
  testId?: string; // LINK TO EXPLORE_TESTS ID (e.g., 't1')
  testName: string;
  resultLabel: string; // e.g. "The Iron Knight"
  resultDescription: string;
  badgeIcon?: string;
  colorTheme?: string;
  dimensions?: { label: string; value: number }[]; // For radar chart visualization
  coreIngredients?: { label: string; value: number }[]; // For progress bars (Attribute Dashboard)
  allowMatch?: boolean; // New: Allow others to click "Match with me"
}

export interface PostData {
  id: string;
  user: User;
  type: PostType;
  timeAgo: string;
  content: string;
  images?: string[];
  tags?: string[];
  extraBadge?: string; // e.g., "Real Person Verified"
  stats: PostStats;
  matchData?: MatchData; // Optional data for MATCH_CHART
  testData?: TestData;   // Optional data for TEST_RESULT
  
  // Monetization Fields
  price?: number; // 0 or undefined = free
  isLocked?: boolean; // Initial state for viewer
  bounty?: number; // New: Reward coins for best answer (Q&A)
}

export interface PollData {
  id: number;
  question: string;
  left: string;
  right: string;
  leftPct: number;
  rightPct: number;
  participants: number; // Number of people participated
}

export interface ExploreTestItem {
  id: string;
  title: string;
  subtitle: string; // e.g., "The Viral TikTok Trend"
  category: string; // e.g., "Love", "Dark", "Career"
  participants: string; // e.g. "2.1M"
  gradient: string; // CSS class for background
  icon: string; // Material Symbol name
  isHot?: boolean;
  isNew?: boolean;
  
  // Platform Monetization
  isPremium?: boolean; // If true, user pays to take test
  price?: number; // Platform price to take test
}

export interface MatchAdvice {
  desc: string;
  targetName: string;
}

export interface ResultType {
  id: string;
  typeId: string;
  title: string;
  englishTitle: string;
  shortDesc: string;
  colorTheme: string;
  badgeIcon: string;
  radarValues: number[];
  coreIngredients: { label: string; value: number }[];
  microscope: string;
  shadowSelf: string;
  matchAdvice: MatchAdvice;
}
