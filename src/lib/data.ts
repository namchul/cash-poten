export type Quiz = {
  question: string;
  options: string[];
  answer: number;
  explain: string;
  category: "상식" | "경제";
};

export const QUIZZES: Quiz[] = [
  {
    category: "경제",
    question: "우리나라의 기준금리를 결정하는 기관은 어디일까요?",
    options: ["기획재정부", "한국은행 금융통화위원회", "금융위원회", "한국거래소"],
    answer: 1,
    explain:
      "기준금리는 한국은행 금융통화위원회가 결정합니다. 금리가 오르면 예금·대출 이자에 함께 영향을 줍니다.",
  },
  {
    category: "상식",
    question: "환율이 오르면(원화 가치 하락) 일반적으로 유리한 쪽은?",
    options: ["수입 기업", "해외 여행객", "수출 기업", "외화 유학생"],
    answer: 2,
    explain:
      "원화 가치가 떨어지면 같은 달러를 받아도 원화로 바꿨을 때 금액이 커져 수출 기업에 유리합니다. 반대로 수입·유학·여행 비용은 늘어납니다.",
  },
  {
    category: "경제",
    question: "물가가 오르는 '인플레이션' 때 가장 불리한 것은?",
    options: ["현금을 많이 가진 사람", "대출이 많은 사람", "주식을 가진 사람", "금을 가진 사람"],
    answer: 0,
    explain:
      "물가가 오르면 같은 현금으로 살 수 있는 것이 줄어듭니다. 현금 비중이 큰 사람이 상대적으로 불리합니다.",
  },
  {
    category: "상식",
    question: "'복리'의 뜻으로 가장 알맞은 것은?",
    options: ["원금에만 이자가 붙는 것", "이자에 다시 이자가 붙는 것", "세금을 두 번 내는 것", "이자를 두 번 나눠 받는 것"],
    answer: 1,
    explain:
      "복리는 이자에 다시 이자가 붙는 방식입니다. 기간이 길어질수록 단리와 차이가 크게 벌어집니다.",
  },
  {
    category: "경제",
    question: "주식 시장에서 '코스닥'에 대한 설명으로 맞는 것은?",
    options: [
      "대기업 위주 시장이다",
      "벤처·중소기업이 많이 상장되어 있다",
      "채권만 거래된다",
      "외환을 거래하는 시장이다",
    ],
    answer: 1,
    explain:
      "코스닥은 벤처기업과 중소기업이 많이 상장된 시장입니다. 코스피는 상대적으로 대형주 비중이 큽니다.",
  },
  {
    category: "상식",
    question: "1년 동안 물가가 3% 올랐다면, 은행 예금 이자가 연 2%일 때 실질 구매력은?",
    options: ["늘어난다", "그대로다", "줄어든다", "알 수 없다"],
    answer: 2,
    explain:
      "실질 수익률은 이자율에서 물가상승률을 뺀 값에 가깝습니다. 2% - 3% = -1%로 구매력은 줄어듭니다.",
  },
  {
    category: "경제",
    question: "신용카드 '무이자 할부'를 이용할 때 가장 주의할 점은?",
    options: [
      "이자가 아주 비싸다",
      "할부 개월 수에 따라 수수료가 붙는 경우가 있다",
      "현금으로만 결제된다",
      "포인트가 두 배 적립된다",
    ],
    answer: 1,
    explain:
      "무이자 할부도 가맹점에 따라 부분 무이자로 수수료가 붙을 수 있습니다. 결제 전에 할부 조건을 확인하세요.",
  },
  {
    category: "상식",
    question: "대한민국에서 '근로장려금'을 신청할 수 있는 곳은?",
    options: ["국민건강보험공단", "국세청 홈택스", "한국은행", "주민센터 세무과"],
    answer: 1,
    explain:
      "근로장려금은 국세청 홈택스(또는 손택스 앱)에서 신청합니다. 매년 5월과 9월에 신청 기간이 있습니다.",
  },
  {
    category: "경제",
    question: "'인덱스 펀드'가 추종하는 것은?",
    options: ["특정 기업의 실적", "시장 지수", "환율", "금값"],
    answer: 1,
    explain:
      "인덱스 펀드는 코스피200 같은 시장 지수를 따라가도록 설계된 펀드로, 운용 보수가 낮은 편입니다.",
  },
  {
    category: "상식",
    question: "전기요금 누진제에서 '누진'의 의미는?",
    options: ["많이 쓸수록 단가가 올라간다", "많이 쓸수록 단가가 내려간다", "항상 같은 단가다", "여름에만 할인된다"],
    answer: 0,
    explain:
      "주택용 전기요금은 사용량 구간이 올라갈수록 kWh당 단가가 높아지는 누진 구조입니다.",
  },
  {
    category: "경제",
    question: "예금자보호제도로 보호되는 1인당 한도는?",
    options: ["1천만 원", "5천만 원", "1억 원", "한도 없음"],
    answer: 1,
    explain:
      "국내 예금자보호 한도는 금융기관별 1인당 원금과 이자를 합쳐 5천만 원입니다(2025년 기준).",
  },
  {
    category: "상식",
    question: "다음 중 '고정비'에 해당하는 것은?",
    options: ["식비", "통신요금", "영화 관람비", "선물 구입비"],
    answer: 1,
    explain: "통신요금·월세·보험료처럼 매달 거의 같은 금액으로 나가는 지출이 고정비입니다.",
  },
  {
    category: "경제",
    question: "주식 '배당금'이란?",
    options: ["주식을 살 때 내는 세금", "회사 이익의 일부를 주주에게 나눠 주는 것", "주식 가격이 오른 차익", "증권사 수수료"],
    answer: 1,
    explain: "배당금은 기업이 낸 이익의 일부를 주주에게 나눠 주는 돈입니다. 배당은 회사 결정에 따라 달라질 수 있습니다.",
  },
  {
    category: "상식",
    question: "무선 이어폰을 오래 쓰게 하는 방법으로 가장 알맞은 것은?",
    options: ["완전 방전 후 충전", "20~80% 사이로 충전", "항상 100% 유지", "뜨거운 곳에 보관"],
    answer: 1,
    explain: "리튬이온 배터리는 20~80% 사이 충전과 고온 회피가 수명에 도움이 됩니다.",
  },
];

/** 날짜로 오늘의 퀴즈를 고른다 (같은 날에는 항상 같은 문제). */
export function quizOfDay(dayKey: string): Quiz {
  const digits = dayKey.replace(/-/g, "");
  const n = Number(digits) || 0;
  return QUIZZES[n % QUIZZES.length];
}

export type StoreItem = {
  id: string;
  brand: string;
  title: string;
  price: number;
  value: string;
  color: string;
  emoji: string;
  tag?: string;
};

export const STORE_ITEMS: StoreItem[] = [
  {
    id: "starbucks-americano",
    brand: "스타벅스",
    title: "카페 아메리카노 Tall",
    price: 4500,
    value: "4,500원",
    color: "#00704a",
    emoji: "☕",
    tag: "인기",
  },
  {
    id: "cu-1000",
    brand: "CU",
    title: "CU 모바일 상품권 1,000원",
    price: 1200,
    value: "1,000원",
    color: "#6e2b8e",
    emoji: "🏪",
    tag: "가성비",
  },
  {
    id: "gs25-2000",
    brand: "GS25",
    title: "GS25 모바일 상품권 2,000원",
    price: 2400,
    value: "2,000원",
    color: "#00a5b5",
    emoji: "🧃",
  },
  {
    id: "baemin-5000",
    brand: "배달의민족",
    title: "배민 배달 상품권 5,000원",
    price: 5500,
    value: "5,000원",
    color: "#2ac1bc",
    emoji: "🍜",
    tag: "야식",
  },
  {
    id: "mega-ice",
    brand: "메가MGC커피",
    title: "아이스 아메리카노 L",
    price: 2200,
    value: "2,000원",
    color: "#f5c400",
    emoji: "🧊",
  },
  {
    id: "oliveyoung-3000",
    brand: "올리브영",
    title: "올리브영 모바일 상품권 3,000원",
    price: 3300,
    value: "3,000원",
    color: "#9bc11e",
    emoji: "🧴",
  },
];

export type RouletteSlice = {
  label: string;
  amount: number;
  weight: number;
  color: string;
};

export const ROULETTE_SLICES: RouletteSlice[] = [
  { label: "+1", amount: 1, weight: 30, color: "#ffe9bf" },
  { label: "+5", amount: 5, weight: 18, color: "#ffd479" },
  { label: "+2", amount: 2, weight: 20, color: "#fff2d6" },
  { label: "+10", amount: 10, weight: 8, color: "#ffc44d" },
  { label: "+3", amount: 3, weight: 14, color: "#ffe9bf" },
  { label: "+20", amount: 20, weight: 6, color: "#ffb020" },
  { label: "+5", amount: 5, weight: 3, color: "#ffd479" },
  { label: "+50", amount: 50, weight: 1, color: "#ff8a3d" },
];

export function pickRouletteIndex(rand: number = Math.random()): number {
  const total = ROULETTE_SLICES.reduce((sum, s) => sum + s.weight, 0);
  let acc = rand * total;
  for (let i = 0; i < ROULETTE_SLICES.length; i += 1) {
    acc -= ROULETTE_SLICES[i].weight;
    if (acc < 0) return i;
  }
  return ROULETTE_SLICES.length - 1;
}

export const ROULETTE_DAILY_LIMIT = 3;
export const TREASURE_DAILY_LIMIT = 100;
export const STEP_GOAL = 10000;
export const STEP_CASH_UNIT = 1000;
export const STEP_DAILY_CASH_CAP = 10;
export const STEP_GOAL_BONUS = 10;

/** 1일차부터 7일차까지 출석 보상 */
export const ATTENDANCE_REWARDS = [2, 3, 5, 8, 10, 15, 50];

export type PartnerMission = {
  id: string;
  title: string;
  highlight: string;
  description: string;
  reward: number;
  url: string;
  emoji: string;
  color: string;
  external: boolean;
};

export const PARTNER_MISSIONS: PartnerMission[] = [
  {
    id: "bebesop",
    title: "베베숲 특가 구경하기",
    highlight: "+30캐시",
    description: "우리 아이 물티슈·생활용품 특가를 쿠팡에서 확인해 보세요.",
    reward: 30,
    url: "https://link.coupang.com/a/jKiWqM2DW8",
    emoji: "🧴",
    color: "#e8f3ff",
    external: true,
  },
  {
    id: "china-poten",
    title: "차이나포텐 직구 정보 구경하기",
    highlight: "+20캐시",
    description: "중국 직구 핫딜과 환율 정보가 모인 커뮤니티를 둘러보세요.",
    reward: 20,
    url: "https://china-poten.vercel.app",
    emoji: "🛒",
    color: "#fff0e6",
    external: true,
  },
];
