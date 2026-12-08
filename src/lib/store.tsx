"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ATTENDANCE_REWARDS,
  PARTNER_MISSIONS,
  ROULETTE_DAILY_LIMIT,
  ROULETTE_SLICES,
  STEP_CASH_UNIT,
  STEP_DAILY_CASH_CAP,
  STEP_GOAL,
  STEP_GOAL_BONUS,
  TREASURE_DAILY_LIMIT,
  pickRouletteIndex,
  quizOfDay,
  type StoreItem,
} from "@/lib/data";
import { todayKey, yesterdayKey } from "@/lib/date";
import type { AppState, Coupon, EarnResult, HistoryEntry } from "@/lib/types";

const STORAGE_KEY = "cashpoten.state.v1";

function initialState(): AppState {
  const today = todayKey();
  return {
    version: 1,
    cash: 0,
    totalEarned: 0,
    totalSpent: 0,
    steps: { date: today, count: 0, rewarded: 0, goalBonus: false },
    treasure: { date: today, count: 0 },
    attendance: { lastDate: null, streak: 0, dates: [] },
    quiz: { date: today, choice: null, solved: false },
    roulette: { date: today, spins: 0 },
    partners: {},
    coupons: [],
    history: [],
    nickname: "캐시포텐 유저",
    createdAt: Date.now(),
  };
}

/** 저장된 상태를 오늘 날짜 기준으로 정리한다 (날짜가 바뀌었으면 일일 항목 초기화). */
function normalize(saved: Partial<AppState> | null): AppState {
  const base = initialState();
  if (!saved || typeof saved !== "object") return base;
  const today = todayKey();
  const merged: AppState = {
    ...base,
    ...saved,
    version: 1,
    steps: saved.steps ?? base.steps,
    treasure: saved.treasure ?? base.treasure,
    attendance: saved.attendance ?? base.attendance,
    quiz: saved.quiz ?? base.quiz,
    roulette: saved.roulette ?? base.roulette,
    partners: saved.partners ?? {},
    coupons: Array.isArray(saved.coupons) ? saved.coupons : [],
    history: Array.isArray(saved.history) ? saved.history : [],
    nickname: saved.nickname || base.nickname,
  };
  if (merged.steps.date !== today) {
    merged.steps = { date: today, count: 0, rewarded: 0, goalBonus: false };
  }
  if (merged.treasure.date !== today) {
    merged.treasure = { date: today, count: 0 };
  }
  if (merged.quiz.date !== today) {
    merged.quiz = { date: today, choice: null, solved: false };
  }
  if (merged.roulette.date !== today) {
    merged.roulette = { date: today, spins: 0 };
  }
  return merged;
}

function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function couponCode(): string {
  const block = () =>
    Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4).padEnd(4, "0");
  return `CP-${block()}-${block()}-${block()}`;
}

type CashPotenContextValue = {
  state: AppState;
  ready: boolean;
  today: string;
  cash: number;
  stepsLeft: number;
  treasureLeft: number;
  rouletteLeft: number;
  attendanceReward: number;
  addSteps: (amount: number) => EarnResult;
  setSteps: (amount: number) => void;
  claimTreasure: () => EarnResult;
  checkIn: () => EarnResult;
  answerQuiz: (choice: number) => EarnResult;
  spinRoulette: () => EarnResult & { index: number };
  claimPartner: (id: string) => EarnResult;
  redeem: (item: StoreItem) => EarnResult & { coupon?: Coupon };
  addDemoCash: (amount?: number) => EarnResult;
  resetAll: () => void;
  setNickname: (name: string) => void;
};

const CashPotenContext = createContext<CashPotenContextValue | null>(null);

export function CashPotenProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => initialState());
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(() => todayKey());
  const stateRef = useRef(state);
  stateRef.current = state;

  // 최초 1회: localStorage 복원
  useEffect(() => {
    let loaded: Partial<AppState> | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      loaded = raw ? (JSON.parse(raw) as Partial<AppState>) : null;
    } catch {
      loaded = null;
    }
    setState(normalize(loaded));
    setReady(true);
  }, []);

  // 상태가 바뀌면 저장
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* 저장 공간이 없으면 무시 (시크릿 모드 등) */
    }
  }, [state, ready]);

  // 자정이 지나거나 탭으로 돌아오면 날짜 갱신
  useEffect(() => {
    const sync = () => {
      const now = todayKey();
      setToday((prev) => {
        if (prev !== now) {
          setState((s) => normalize(s));
          return now;
        }
        return prev;
      });
    };
    const timer = window.setInterval(sync, 60_000);
    window.addEventListener("focus", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const pushEarn = useCallback((s: AppState, amount: number, title: string): AppState => {
    const entry: HistoryEntry = { id: newId(), at: Date.now(), amount, title, kind: "earn" };
    return {
      ...s,
      cash: s.cash + amount,
      totalEarned: s.totalEarned + amount,
      history: [entry, ...s.history].slice(0, 300),
    };
  }, []);

  const addSteps = useCallback(
    (amount: number): EarnResult => {
      const s = stateRef.current;
      if (!Number.isFinite(amount) || amount <= 0) {
        return { ok: false, amount: 0, message: "걸음 수를 확인해 주세요." };
      }
      const nextCount = Math.min(s.steps.count + Math.round(amount), 99_999);
      const deserved = Math.min(Math.floor(nextCount / STEP_CASH_UNIT), STEP_DAILY_CASH_CAP);
      const gained = Math.max(0, deserved - s.steps.rewarded);
      const goalNow = !s.steps.goalBonus && nextCount >= STEP_GOAL;

      let next: AppState = {
        ...s,
        steps: {
          ...s.steps,
          count: nextCount,
          rewarded: s.steps.rewarded + gained,
          goalBonus: s.steps.goalBonus || goalNow,
        },
      };
      if (gained > 0) next = pushEarn(next, gained, `걸음 ${nextCount.toLocaleString("ko-KR")}보 적립`);
      if (goalNow) next = pushEarn(next, STEP_GOAL_BONUS, "만보 목표 달성 보너스");
      setState(next);

      const total = gained + (goalNow ? STEP_GOAL_BONUS : 0);
      if (total > 0) {
        return {
          ok: true,
          amount: total,
          message: goalNow
            ? `만보 달성! +${STEP_GOAL_BONUS + gained}캐시`
            : `+${gained}캐시 적립 (걸음 ${nextCount.toLocaleString("ko-KR")}보)`,
        };
      }
      return { ok: true, amount: 0, message: `${nextCount.toLocaleString("ko-KR")}보 기록됨` };
    },
    [pushEarn],
  );

  const setSteps = useCallback(
    (amount: number) => {
      const s = stateRef.current;
      const target = Math.max(0, Math.min(Math.round(amount), 99_999));
      const deserved = Math.min(Math.floor(target / STEP_CASH_UNIT), STEP_DAILY_CASH_CAP);
      const gained = Math.max(0, deserved - s.steps.rewarded);
      const goalNow = !s.steps.goalBonus && target >= STEP_GOAL;
      let next: AppState = {
        ...s,
        steps: {
          ...s.steps,
          count: target,
          rewarded: s.steps.rewarded + gained,
          goalBonus: s.steps.goalBonus || goalNow,
        },
      };
      if (gained > 0) next = pushEarn(next, gained, `걸음 ${target.toLocaleString("ko-KR")}보 적립`);
      if (goalNow) next = pushEarn(next, STEP_GOAL_BONUS, "만보 목표 달성 보너스");
      setState(next);
    },
    [pushEarn],
  );

  const claimTreasure = useCallback((): EarnResult => {
    const s = stateRef.current;
    if (s.treasure.count >= TREASURE_DAILY_LIMIT) {
      return { ok: false, amount: 0, message: "오늘 보물상자는 다 열었어요. 내일 다시 만나요!" };
    }
    const next = pushEarn(
      { ...s, treasure: { ...s.treasure, count: s.treasure.count + 1 } },
      1,
      "보물상자 열기",
    );
    setState(next);
    return { ok: true, amount: 1, message: "+1캐시" };
  }, [pushEarn]);

  const checkIn = useCallback((): EarnResult => {
    const s = stateRef.current;
    const now = todayKey();
    if (s.attendance.lastDate === now) {
      return { ok: false, amount: 0, message: "오늘은 이미 출석했어요." };
    }
    const streak = s.attendance.lastDate === yesterdayKey() ? s.attendance.streak + 1 : 1;
    const reward = ATTENDANCE_REWARDS[(streak - 1) % 7];
    const next = pushEarn({
      ...s,
      attendance: {
        lastDate: now,
        streak,
        dates: [...s.attendance.dates, now].slice(-60),
      },
    }, reward, `출석체크 ${streak}일차`);
    setState(next);
    return {
      ok: true,
      amount: reward,
      message: `출석 완료! +${reward}캐시`,
      detail: streak % 7 === 0 ? "7일 연속 보너스 포함" : `${streak}일 연속 출석 중`,
    };
  }, [pushEarn]);

  const answerQuiz = useCallback(
    (choice: number): EarnResult => {
      const s = stateRef.current;
      if (s.quiz.solved) {
        return { ok: false, amount: 0, message: "오늘의 퀴즈는 이미 풀었어요." };
      }
      const correct = choice === quizOfDay(s.quiz.date).answer;
      let next: AppState = { ...s, quiz: { ...s.quiz, solved: true, choice } };
      if (correct) next = pushEarn(next, 10, "오늘의 퀴즈 정답");
      setState(next);
      return correct
        ? { ok: true, amount: 10, message: "정답이에요! +10캐시" }
        : { ok: false, amount: 0, message: "아쉽지만 오답이에요. 해설을 확인해 보세요." };
    },
    [pushEarn],
  );

  const spinRoulette = useCallback((): EarnResult & { index: number } => {
    const s = stateRef.current;
    if (s.roulette.spins >= ROULETTE_DAILY_LIMIT) {
      return { ok: false, amount: 0, message: "오늘 룰렛은 3회 모두 사용했어요.", index: -1 };
    }
    const index = pickRouletteIndex();
    const amount = ROULETTE_SLICES[index].amount;
    const next = pushEarn(
      { ...s, roulette: { ...s.roulette, spins: s.roulette.spins + 1 } },
      amount,
      "행운 룰렛",
    );
    setState(next);
    return { ok: true, amount, message: `룰렛 결과 +${amount}캐시`, index };
  }, [pushEarn]);

  const claimPartner = useCallback(
    (id: string): EarnResult => {
      const s = stateRef.current;
      const mission = PARTNER_MISSIONS.find((m) => m.id === id);
      if (!mission) return { ok: false, amount: 0, message: "미션을 찾을 수 없어요." };
      const now = todayKey();
      if (s.partners[id] === now) {
        return { ok: false, amount: 0, message: "오늘은 이미 적립한 미션이에요." };
      }
      const next = pushEarn(
        { ...s, partners: { ...s.partners, [id]: now } },
        mission.reward,
        mission.title,
      );
      setState(next);
      return { ok: true, amount: mission.reward, message: `+${mission.reward}캐시 적립!` };
    },
    [pushEarn],
  );

  const redeem = useCallback(
    (item: StoreItem): EarnResult & { coupon?: Coupon } => {
      const s = stateRef.current;
      if (s.cash < item.price) {
        return {
          ok: false,
          amount: 0,
          message: `${(item.price - s.cash).toLocaleString("ko-KR")}캐시가 더 필요해요.`,
        };
      }
      const coupon: Coupon = {
        id: newId(),
        itemId: item.id,
        title: item.title,
        brand: item.brand,
        code: couponCode(),
        at: Date.now(),
      };
      const entry: HistoryEntry = {
        id: newId(),
        at: Date.now(),
        amount: item.price,
        title: `${item.brand} 교환`,
        kind: "spend",
      };
      setState({
        ...s,
        cash: s.cash - item.price,
        totalSpent: s.totalSpent + item.price,
        coupons: [coupon, ...s.coupons].slice(0, 100),
        history: [entry, ...s.history].slice(0, 300),
      });
      return {
        ok: true,
        amount: item.price,
        message: `${item.title} 교환 완료`,
        coupon,
      };
    },
    [],
  );

  const addDemoCash = useCallback(
    (amount = 1500): EarnResult => {
      const next = pushEarn(stateRef.current, amount, "데모 캐시 충전(테스트용)");
      setState(next);
      return { ok: true, amount, message: `테스트용 캐시 +${amount} 충전` };
    },
    [pushEarn],
  );

  const resetAll = useCallback(() => {
    const fresh = initialState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      /* ignore */
    }
  }, []);

  const setNickname = useCallback((name: string) => {
    const trimmed = name.trim().slice(0, 12);
    if (!trimmed) return;
    setState((s) => ({ ...s, nickname: trimmed }));
  }, []);

  const value = useMemo<CashPotenContextValue>(
    () => ({
      state,
      ready,
      today,
      cash: state.cash,
      stepsLeft: Math.max(0, STEP_GOAL - state.steps.count),
      treasureLeft: Math.max(0, TREASURE_DAILY_LIMIT - state.treasure.count),
      rouletteLeft: Math.max(0, ROULETTE_DAILY_LIMIT - state.roulette.spins),
      attendanceReward:
        state.attendance.lastDate === today
          ? 0
          : ATTENDANCE_REWARDS[
              state.attendance.lastDate === yesterdayKey()
                ? state.attendance.streak % 7
                : 0
            ],
      addSteps,
      setSteps,
      claimTreasure,
      checkIn,
      answerQuiz,
      spinRoulette,
      claimPartner,
      redeem,
      addDemoCash,
      resetAll,
      setNickname,
    }),
    [
      state,
      ready,
      today,
      addSteps,
      setSteps,
      claimTreasure,
      checkIn,
      answerQuiz,
      spinRoulette,
      claimPartner,
      redeem,
      addDemoCash,
      resetAll,
      setNickname,
    ],
  );

  return <CashPotenContext.Provider value={value}>{children}</CashPotenContext.Provider>;
}

export function useCashPoten(): CashPotenContextValue {
  const ctx = useContext(CashPotenContext);
  if (!ctx) throw new Error("useCashPoten must be used within CashPotenProvider");
  return ctx;
}
