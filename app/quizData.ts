// 定義學院資料
export const ACADEMIES = {
  LION: {
    id: 'lion',
    name: '勇氣之獅學院',
    desc: '你擁有過人的膽識，天生的領導者，總是衝在最前面保護大家。',
    color: 'from-red-500 to-orange-500',
  },
  EAGLE: {
    id: 'eagle',
    name: '智慧之鷹學院',
    desc: '你的邏輯清晰，總能看見別人忽略的細節，知識是你最強的武器。',
    color: 'from-blue-500 to-cyan-500',
  },
  BADGER: {
    id: 'badger',
    name: '忠誠之獾學院',
    desc: '你重視承諾且勤奮，是朋友最堅實的後盾，擁有最溫暖的心。',
    color: 'from-yellow-400 to-amber-600',
  },
  SNAKE: {
    id: 'snake',
    name: '野心之蛇學院',
    desc: '為了達成目標，你會不惜一切代價。你充滿謀略，知道如何贏得勝利。',
    color: 'from-green-500 to-emerald-700',
  },
};

// 定義題目
export const QUESTIONS = [
  {
    id: 1,
    question: '在森林裡迷路了，前面有四條路，你會選？',
    options: [
      { text: '看起來充滿陽光的大道', type: 'LION' },
      { text: '幽靜且充滿神秘的小徑', type: 'SNAKE' },
      { text: '有動物足跡的泥土路', type: 'BADGER' },
      { text: '通往高處的崎嶇山路', type: 'EAGLE' },
    ],
  },
  {
    id: 2,
    question: '如果能擁有一種魔法，你希望是？',
    options: [
      { text: '讀心術，看穿謊言', type: 'EAGLE' },
      { text: '隱形術，來去無蹤', type: 'SNAKE' },
      { text: '防護罩，保護大家', type: 'BADGER' },
      { text: '火球術，擊退敵人', type: 'LION' },
    ],
  },
  {
    id: 3,
    question: '朋友被欺負了，你會？',
    options: [
      { text: '直接衝去找對方算帳', type: 'LION' },
      { text: '安撫朋友，陪伴在他身邊', type: 'BADGER' },
      { text: '分析局勢，想出報復計畫', type: 'SNAKE' },
      { text: '蒐集證據，講道理讓對方認輸', type: 'EAGLE' },
    ],
  },
];
