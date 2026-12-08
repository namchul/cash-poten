export type HistoryKind = "earn" | "spend";

export type HistoryEntry = {
  id: string;
  at: number;
  amount: number;
  title: string;
  kind: HistoryKind;
};

export type Coupon = {
  id: string;
  itemId: string;
  title: string;
  brand: string;
  code: string;
  at: number;
};

export type StepState = {
  date: string;
  count: number;
  /** 걸음으로 오늘 적립한 캐시 (1,000보 = 1캐시, 하루 10캐시까지) */
  rewarded: number;
  /** 10,000보 목표 달성 보너스를 받았는지 */
  goalBonus: boolean;
};

export type TreasureState = {
  date: string;
  count: number;
};

export type AttendanceState = {
  lastDate: string | null;
  streak: number;
  dates: string[];
};

export type QuizState = {
  date: string;
  choice: number | null;
  solved: boolean;
};

export type RouletteState = {
  date: string;
  spins: number;
};

export type AppState = {
  version: 1;
  cash: number;
  totalEarned: number;
  totalSpent: number;
  steps: StepState;
  treasure: TreasureState;
  attendance: AttendanceState;
  quiz: QuizState;
  roulette: RouletteState;
  /** 미션 id -> 마지막 적립 날짜 */
  partners: Record<string, string>;
  coupons: Coupon[];
  history: HistoryEntry[];
  nickname: string;
  createdAt: number;
};

export type EarnResult = {
  ok: boolean;
  amount: number;
  message: string;
  /** 룰렛처럼 결과를 화면에 크게 보여줄 때 쓰는 값 */
  detail?: string;
};
