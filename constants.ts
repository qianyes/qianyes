
import { PostData, PostType, PollData, ExploreTestItem, ResultType } from './types';

// --- Explore Self / Viral Tests Data ---
export const EXPLORE_TESTS: ExploreTestItem[] = [
  {
    id: 't1',
    title: '红旗警报测试',
    subtitle: 'Red Flag Test',
    category: 'Relationship',
    participants: '3.2M',
    gradient: 'from-[#ef4444] to-[#991b1b]',
    icon: 'flag',
    isHot: true,
    price: 2
  },
  {
    id: 't2',
    title: '金毛 vs 黑猫',
    subtitle: 'Energy Type',
    category: 'Vibe',
    participants: '1.8M',
    gradient: 'from-[#eab308] to-[#a16207]',
    icon: 'pets',
    isNew: true,
    price: 0
  },
  {
    id: 't3',
    title: '依恋体质检测',
    subtitle: 'Attachment Style',
    category: 'Psychology',
    participants: '890k',
    gradient: 'from-[#8b5cf6] to-[#4c1d95]',
    icon: 'link',
    price: 5
  },
  {
    id: 't4',
    title: '你的气场颜色',
    subtitle: 'Aura Color',
    category: 'Mystic',
    participants: '2.5M',
    gradient: 'from-[#06b6d4] to-[#3b82f6]',
    icon: 'blur_on',
    isHot: true,
    price: 8
  },
  {
    id: 't5',
    title: '致命诱惑原型',
    subtitle: 'Seduction Type',
    category: 'Dark',
    participants: '950k',
    gradient: 'from-[#be123c] to-[#881337]',
    icon: 'favorite',
    price: 6
  },
  {
    id: 't6',
    title: '社交电池容量',
    subtitle: 'Social Battery',
    category: 'Introvert',
    participants: '1.2M',
    gradient: 'from-[#10b981] to-[#047857]',
    icon: 'battery_charging_full',
    price: 1
  },
  {
    id: 't7',
    title: '隐藏控制欲',
    subtitle: 'Control Freak',
    category: 'Dark',
    participants: '600k',
    gradient: 'from-[#57534e] to-[#1c1917]',
    icon: 'lock',
    price: 10
  },
  {
    id: 't8',
    title: '爱情五种语言',
    subtitle: 'Love Language',
    category: 'Love',
    participants: '5.1M',
    gradient: 'from-[#db2777] to-[#9d174d]',
    icon: 'favorite_border',
    price: 0
  },
  {
    id: 't9',
    title: '职场人设图鉴',
    subtitle: 'Career Persona',
    category: 'Career',
    participants: '450k',
    gradient: 'from-[#3b82f6] to-[#1d4ed8]',
    icon: 'work',
    isNew: true,
    price: 3
  },
  {
    id: 't10',
    title: '潜意识恐惧',
    subtitle: 'Deep Fear',
    category: 'Psychology',
    participants: '720k',
    gradient: 'from-[#3f3f46] to-[#18181b]',
    icon: 'visibility',
    price: 4
  },
  {
    id: 't11',
    title: '美学人格',
    subtitle: 'Aesthetic Core',
    category: 'Art',
    participants: '1.1M',
    gradient: 'from-[#f472b6] to-[#c084fc]',
    icon: 'palette',
    price: 0
  },
  {
    id: 't12',
    title: '防御机制',
    subtitle: 'Defense Mech',
    category: 'Psychology',
    participants: '580k',
    gradient: 'from-[#6366f1] to-[#4338ca]',
    icon: 'shield',
    price: 5
  }
];

// --- Daily Warm-up Polls Data ---
export const DAILY_POLLS: PollData[] = [
  { 
    id: 1, 
    question: "周末充电方式？", 
    left: "狂欢派对", 
    right: "独处冥想", 
    leftPct: 62, 
    rightPct: 38,
    participants: 2341
  },
  { 
    id: 2, 
    question: "必须选个超能力？", 
    left: "读心术", 
    right: "隐身术", 
    leftPct: 45, 
    rightPct: 55,
    participants: 1890
  },
  { 
    id: 3, 
    question: "街角偶遇前任？", 
    left: "大方招呼", 
    right: "假装瞎了", 
    leftPct: 20, 
    rightPct: 80,
    participants: 3102
  },
  { 
    id: 4, 
    question: "理想初次约会？", 
    left: "热闹夜市", 
    right: "安静书店", 
    leftPct: 70, 
    rightPct: 30,
    participants: 1560
  }
];

// --- Personality Test Data ---
export interface Question {
  id: number;
  text: string;
  options: { label: string; score: string }[];
}

export interface CoreIngredient {
  label: string;
  value: number; // 0-100
}

export { ResultType };

export const RADAR_LABELS = ['情绪化', '独立性', '控制欲', '安全感', '社交度'];

export const TEST_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "在一段深度依恋关系中，你认为“规则”存在的意义是？",
    options: [
      { label: "规则是用来打破的，我喜欢在边缘试探底线", score: "BRAT" },
      { label: "规则是安全的围栏，让我能安心地交付自己", score: "SUB" },
      { label: "规则由我制定，是为了让关系更高效运转", score: "DOM" }
    ]
  },
  {
    id: 2,
    text: "当由于对方的原因导致计划被打乱时，你的第一反应是？",
    options: [
      { label: "感到焦虑，但不敢表达，默默忍受", score: "SUB" },
      { label: "迅速接管局面，重新安排一切，并指出错误", score: "DOM" },
      { label: "无所谓，甚至觉得突发状况更有趣", score: "SWITCH" }
    ]
  },
  {
    id: 3,
    text: "你更倾向于哪种精神层面的互动方式？",
    options: [
      { label: "像导师一样，指引对方的成长方向", score: "DOM" },
      { label: "像孩子一样，毫无保留地被包容和照顾", score: "LITTLE" },
      { label: "像对手一样，在智力和情感上势均力敌地博弈", score: "SWITCH" }
    ]
  },
  {
    id: 4,
    text: "关于“被注视”，你的真实感受是？",
    options: [
      { label: "我渴望成为焦点，展示自己让我获得能量", score: "EXH" },
      { label: "我更喜欢在暗处观察，洞察每个人", score: "VOY" },
      { label: "只希望被特定的人注视，其他人无关紧要", score: "DEVOTED" }
    ]
  },
  {
    id: 5,
    text: "如果把你的性格比作一种天气，最接近的是？",
    options: [
      { label: "雷暴，强烈、不可预测、充满张力", score: "CHAOS" },
      { label: "晴空，稳定、温暖、给人方向感", score: "WARM" },
      { label: "迷雾，神秘、流动、让人捉摸不透", score: "MIST" }
    ]
  },
  {
    id: 6,
    text: "在情感表达上，你通常是？",
    options: [
      { label: "直球攻击，想要的一定要得到", score: "HUNTER" },
      { label: "迂回暗示，等待对方主动来解读我", score: "PREY" },
      { label: "克制隐忍，爱是责任不是放肆", score: "GUARDIAN" }
    ]
  },
  {
    id: 7,
    text: "面对伴侣的脆弱时刻，你会？",
    options: [
      { label: "提供坚实的臂膀，解决问题", score: "DADDY" },
      { label: "陪着一起哭，共情能力爆棚", score: "PUPPY" },
      { label: "感到一丝兴奋，想要以此为契机深入对方内心", score: "SADIST" }
    ]
  },
  {
    id: 8,
    text: "你认为完美的契合，更像是？",
    options: [
      { label: "齿轮咬合，严丝合缝的秩序感", score: "ORDER" },
      { label: "水乳交融，甚至失去自我的边界感", score: "MELT" },
      { label: "猫鼠游戏，永远在追逐的动态平衡", score: "GAME" }
    ]
  },
  {
    id: 9,
    text: "对于“归属感”，你的理解是？",
    options: [
      { label: "我属于我自己，但我选择和你同行", score: "INDEP" },
      { label: "我想完全属于某人，成为他的一部分", score: "BELONG" },
      { label: "我必须拥有某人，他是我的私有财产", score: "OWN" }
    ]
  },
  {
    id: 10,
    text: "最后，你希望对方如何形容你？",
    options: [
      { label: "你是我的神/信仰", score: "GOD" },
      { label: "你是我的乖孩子/宝藏", score: "PET" },
      { label: "你是我唯一的对手/灵魂伴侣", score: "PARTNER" }
    ]
  }
];

export const TEST_RESULTS: ResultType[] = [
  {
    id: 'SLIME',
    typeId: 'Type-01',
    title: '粘人史莱姆',
    englishTitle: 'The Sticky Slime',
    shortDesc: '像果冻一样柔软透明，渴望完全的融合与依赖。',
    colorTheme: 'from-[#d946ef] to-[#8b5cf6]', // Pink/Purple
    badgeIcon: '💧',
    radarValues: [90, 10, 20, 30, 60], // High Emotion, Low Independence
    coreIngredients: [
      { label: '依恋浓度', value: 95 },
      { label: '边界感', value: 10 },
      { label: '共情力', value: 85 }
    ],
    microscope: '极度敏感体质，你的雷达能捕捉对方万分之一的情绪波动。你不是没有骨头，而是你选择融化在信任的人怀里。',
    shadowSelf: '害怕被抛弃，有时会通过过度的示弱或“甚至让自己受伤”来获取关注，潜意识里在测试对方的底线。',
    matchAdvice: {
      desc: '你需要一个能包容你所有不安、且内核极其稳定的容器。',
      targetName: '铁甲骑士 (Iron Knight)'
    }
  },
  {
    id: 'KNIGHT',
    typeId: 'Type-02',
    title: '铁甲骑士',
    englishTitle: 'The Iron Knight',
    shortDesc: '沉默的守护者，秩序的建立者。',
    colorTheme: 'from-[#3b82f6] to-[#1e40af]', // Blue
    badgeIcon: '🛡️',
    radarValues: [20, 90, 80, 95, 40],
    coreIngredients: [
      { label: '责任感', value: 98 },
      { label: '控制欲', value: 75 },
      { label: '情绪稳定性', value: 90 }
    ],
    microscope: '你习惯将情绪藏在盔甲之下。对你来说，爱不是言语，而是解决问题和提供安全。你的控制欲来源于保护欲。',
    shadowSelf: '由于过度压抑自我需求，有时会显得冷漠或独断专行。你很难示弱，因为你觉得倒下就是失职。',
    matchAdvice: {
      desc: '你需要一个能看穿你盔甲下疲惫，并让你卸下防备的人。',
      targetName: '粘人史莱姆 (Sticky Slime)'
    }
  },
  {
    id: 'FOX',
    typeId: 'Type-03',
    title: '狡黠赤狐',
    englishTitle: 'The Cunning Fox',
    shortDesc: '游走在危险边缘的试探者，聪明的反叛者。',
    colorTheme: 'from-[#f97316] to-[#dc2626]', // Orange/Red
    badgeIcon: '🦊',
    radarValues: [70, 60, 50, 40, 80],
    coreIngredients: [
      { label: '挑衅值', value: 88 },
      { label: '智力博弈', value: 80 },
      { label: '服从度', value: 30 }
    ],
    microscope: '你是“Brat”属性的集大成者。你挑战权威并非为了推翻，而是为了确认权威的坚固性。你只服从比你更聪明的人。',
    shadowSelf: '通过制造麻烦来确认被爱。如果对方没有接住你的招数，你会迅速感到无趣并撤离。',
    matchAdvice: {
      desc: '你需要一个拥有绝对气场，能笑着看着你闹然后一把按住你的人。',
      targetName: '冷面教官 (Drill Instructor)'
    }
  },
  {
    id: 'INSTRUCTOR',
    typeId: 'Type-04',
    title: '冷面教官',
    englishTitle: 'The Drill Instructor',
    shortDesc: '严格的标准制定者，追求极致的完美与驯化。',
    colorTheme: 'from-[#10b981] to-[#065f46]', // Emerald
    badgeIcon: '⚖️',
    radarValues: [10, 85, 95, 80, 30],
    coreIngredients: [
      { label: '原则性', value: 99 },
      { label: '调教欲', value: 90 },
      { label: '宽容度', value: 20 }
    ],
    microscope: '你眼里容不下沙子。你享受将原石打磨成钻石的过程。你的爱是严厉的，因为你看到了对方未曾发掘的潜力。',
    shadowSelf: '可能将伴侣物化为自己的“作品”，忽略了对方作为独立个体的感受。过于追求完美会让关系窒息。',
    matchAdvice: {
      desc: '你需要一个既有可塑性，又能在关键时刻给你惊喜的顽皮灵魂。',
      targetName: '狡黠赤狐 (Cunning Fox)'
    }
  },
  {
    id: 'MIRROR',
    typeId: 'Type-05',
    title: '双生镜像',
    englishTitle: 'The Twin Mirror',
    shortDesc: '你是我，我是你。追求灵魂共振的自恋者。',
    colorTheme: 'from-[#06b6d4] to-[#6366f1]', // Cyan/Indigo
    badgeIcon: '🪞',
    radarValues: [60, 50, 50, 50, 90],
    coreIngredients: [
      { label: '同步率', value: 95 },
      { label: '展示欲', value: 80 },
      { label: '独立性', value: 40 }
    ],
    microscope: '你是天生的演员，也是最完美的观众。你渴望在对方眼中看到完美的自己。Switch 属性让你能无缝切换角色。',
    shadowSelf: '容易陷入自我感动。有时候你爱的不是对方，而是那个“被对方深爱着的自己”。',
    matchAdvice: {
      desc: '你需要一个能陪你演完这场盛大剧目，且永不拆台的搭档。',
      targetName: '幻影魔术师 (The Magician)'
    }
  },
  {
    id: 'WOLF',
    typeId: 'Type-06',
    title: '荒原孤狼',
    englishTitle: 'The Lone Wolf',
    shortDesc: '野性难驯，只对一个人低头的顶级掠食者。',
    colorTheme: 'from-[#71717a] to-[#18181b]', // Zinc/Black
    badgeIcon: '🐺',
    radarValues: [40, 95, 85, 30, 20],
    coreIngredients: [
      { label: '占有欲', value: 92 },
      { label: '忠诚度', value: 95 },
      { label: '社交欲望', value: 10 }
    ],
    microscope: '你对泛泛之交毫无兴趣。你的领地意识极强，进入你圈子的人极少。但一旦认定，你就是最忠诚的卫士和最凶猛的猎手。',
    shadowSelf: '极端的排他性。你可能会无意识地切断伴侣的社交圈，因为你希望对方的世界里只有你。',
    matchAdvice: {
      desc: '你需要一个能理解你的孤独，并愿意成为你唯一领地的温柔猎物。',
      targetName: '温室白兔 (White Rabbit)'
    }
  },
  {
    id: 'RABBIT',
    typeId: 'Type-07',
    title: '温室白兔',
    englishTitle: 'The White Rabbit',
    shortDesc: '纯洁无瑕，激起他人最原始破坏欲与保护欲的存在。',
    colorTheme: 'from-[#f472b6] to-[#be185d]', // Pink
    badgeIcon: '🐰',
    radarValues: [80, 20, 10, 40, 50],
    coreIngredients: [
      { label: '纯真感', value: 90 },
      { label: '受控倾向', value: 85 },
      { label: '治愈力', value: 80 }
    ],
    microscope: '你的天真不是无知，而是一种选择。你通过示弱来掌控强者。看似是猎物，实则是最高明的猎手。',
    shadowSelf: '容易陷入“受害者心态”，习惯性地逃避责任。过度依赖他人的决策来规避风险。',
    matchAdvice: {
      desc: '你需要一个强大到足以为你遮风挡雨，并不舍得让你沾染尘埃的人。',
      targetName: '荒原孤狼 (Lone Wolf)'
    }
  },
  {
    id: 'PUPPET',
    typeId: 'Type-08',
    title: '提线木偶',
    englishTitle: 'The Marionette',
    shortDesc: '放空大脑，将灵魂的线交给信任之人牵引。',
    colorTheme: 'from-[#a855f7] to-[#4c1d95]', // Purple
    badgeIcon: '🧵',
    radarValues: [30, 5, 5, 90, 20],
    coreIngredients: [
      { label: '臣服度', value: 100 },
      { label: '物化倾向', value: 80 },
      { label: '疼痛耐受', value: 70 }
    ],
    microscope: '你追求极致的“无脑”状态。在放弃思考和选择的那一刻，你感受到了前所未有的自由与宁静。',
    shadowSelf: '自我边界极其模糊。如果遇到错误的牵线人，你可能会彻底粉碎。你需要学会辨别谁值得交付。',
    matchAdvice: {
      desc: '你需要一个拥有极高道德标准，且技术精湛的操纵师。',
      targetName: '造梦师 (Dream Maker)'
    }
  }
];

// --- Existing Feed Data ---

export const POSTS: PostData[] = [
  {
    id: 'feed-1',
    user: {
      username: 'Kiko_99',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      isVerified: false,
      personalityTag: 'Switch',
      badgeIcon: '🦊'
    },
    type: PostType.IMAGE,
    timeAgo: '20分钟前',
    content: '今天的穿搭灵感来自那种“生人勿近”的氛围。在这个圈子里，衣服也是一种语言。🖤 #OOTD #亚文化',
    images: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop'],
    stats: { likes: 1240, comments: 88, isLiked: false }
  },
  {
    id: 'feed-2',
    user: {
      username: 'Mist_K',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
      isVerified: true,
      personalityTag: 'Dom',
      badgeIcon: '🛡️'
    },
    type: PostType.QUOTE,
    timeAgo: '1小时前',
    content: '看着你完全信任我的样子，比什么都让我上瘾。',
    extraBadge: '情感独白',
    stats: { likes: 890, comments: 120, isLiked: true }
  },
  {
    id: 'feed-3',
    user: {
      username: 'Neon_Rider',
      avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop',
      isVerified: false,
      personalityTag: 'Sub',
      badgeIcon: '💧'
    },
    type: PostType.MATCH_CHART,
    timeAgo: '2小时前',
    content: '不敢相信，居然在这个app里找到了98%契合度的同类。',
    matchData: {
      targetUserAvatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200&auto=format&fit=crop',
      targetUserName: 'Sasha_X',
      matchScore: 98,
      matchCategory: '综合契合度'
    },
    stats: { likes: 442, comments: 56, isLiked: false }
  },
  {
    id: 'feed-4-paid',
    user: {
      username: 'Siren_V',
      avatarUrl: 'https://images.unsplash.com/photo-1620407421307-e67c8702b85e?q=80&w=200&auto=format&fit=crop',
      isVerified: false,
      personalityTag: 'Brat',
      badgeIcon: '🐈‍⬛'
    },
    type: PostType.TEST_RESULT,
    timeAgo: '5分钟前',
    content: '终于做了这个红旗警报测试。结果…有点意外。想知道我是不是你的危险源吗？ 🚩',
    price: 3,
    isLocked: true,
    testData: {
      testId: 't1', // ADDED TEST ID
      testName: '红旗警报测试',
      resultLabel: '🚩 危险迷人',
      resultDescription: '解锁后查看详细红旗指数与匹配建议。',
      badgeIcon: '🚩',
      colorTheme: 'from-[#ef4444] to-[#991b1b]',
      allowMatch: true,
      dimensions: [
         { label: '控制', value: 88 },
         { label: '嫉妒', value: 92 },
         { label: '依赖', value: 45 },
         { label: '操纵', value: 75 },
         { label: '冷漠', value: 20 }
      ],
      coreIngredients: [
         { label: '危险指数', value: 90 },
         { label: '迷人指数', value: 85 },
         { label: '安全感', value: 10 }
      ]
    },
    stats: { likes: 56, comments: 12, unlocks: 8 }
  }
];
