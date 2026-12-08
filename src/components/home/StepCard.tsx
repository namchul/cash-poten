"use client";

import { useEffect, useMemo, useState } from "react";
import { STEP_CASH_UNIT, STEP_DAILY_CASH_CAP, STEP_GOAL } from "@/lib/data";
import { formatNumber } from "@/lib/date";
import { useCashPoten } from "@/lib/store";
import { useToast } from "@/components/Toast";

function Gauge({ value }: { value: number }) {
  const size = 176;
  const stroke = 15;
  const r = (size - stroke) / 2 - 2;
  const c = 2 * Math.PI * r;
  const ratio = Math.min(1, value / STEP_GOAL);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffd479" />
            <stop offset="55%" stopColor="#ffb020" />
            <stop offset="100%" stopColor="#f08c00" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="gauge-track" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,.61,.36,1)" }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[11px] font-semibold text-sub">오늘 걸음</span>
        <span className="cash-number text-[33px] font-extrabold leading-tight tracking-tight">
          {formatNumber(value)}
        </span>
        <span className="text-[12px] font-semibold text-sub">
          / {formatNumber(STEP_GOAL)}보 · {Math.round(ratio * 100)}%
        </span>
      </div>
    </div>
  );
}

export default function StepCard() {
  const { state, addSteps, setSteps } = useCashPoten();
  const showToast = useToast();
  const [auto, setAuto] = useState(false);
  const [inputOpen, setInputOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const steps = state.steps.count;
  const earned = state.steps.rewarded;

  const remainToGoal = Math.max(0, STEP_GOAL - steps);
  const percent = Math.min(100, Math.round((steps / STEP_GOAL) * 100));

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      addSteps(220 + Math.round(Math.random() * 120));
    }, 620);
    return () => window.clearInterval(id);
  }, [auto, addSteps]);

  useEffect(() => {
    if (steps >= 20_000) setAuto(false);
  }, [steps]);

  const goalLabel = useMemo(() => {
    if (state.steps.goalBonus) return "목표 달성 보너스 +10캐시 받음";
    if (remainToGoal === 0) return "목표 달성!";
    return `목표까지 ${formatNumber(remainToGoal)}보`;
  }, [state.steps.goalBonus, remainToGoal]);

  const walk = (amount: number) => {
    const result = addSteps(amount);
    if (result.ok) showToast(result.message, "coin");
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(8);
  };

  const submitManual = () => {
    const parsed = Number(inputValue.replace(/[^0-9]/g, ""));
    if (!parsed) {
      showToast("걸음 수를 숫자로 입력해 주세요.", "warn");
      return;
    }
    setSteps(parsed);
    setInputOpen(false);
    setInputValue("");
    showToast(`${formatNumber(parsed)}보로 기록했어요.`, "ok");
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-line/60">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-[15px] font-bold">오늘의 만보기</h2>
        <span className="rounded-full bg-mint-soft px-2 py-0.5 text-[10px] font-bold text-mint-dark">
          시뮬레이터
        </span>
      </div>

      <div className="flex flex-col items-center pt-2">
        <div className="relative">
          <span className="absolute inset-0 -z-0 animate-pulseRing rounded-full bg-gold/10" aria-hidden />
          <Gauge value={steps} />
        </div>
        <p className="mt-1 text-[12px] font-semibold text-sub">{goalLabel}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#fafbfd] p-3 text-center">
        <div>
          <p className="text-[11px] font-semibold text-sub">걸음 적립</p>
          <p className="cash-number text-[15px] font-bold text-gold-dark">
            {earned} / {STEP_DAILY_CASH_CAP}캐시
          </p>
        </div>
        <div className="border-l border-line/70">
          <p className="text-[11px] font-semibold text-sub">적립 기준</p>
          <p className="text-[15px] font-bold">{formatNumber(STEP_CASH_UNIT)}보 = 1캐시</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => walk(1000)}
          className="tap rounded-xl bg-gold py-2.5 text-[13px] font-bold text-[#4a2c00] shadow-coin"
        >
          +1,000보
        </button>
        <button
          type="button"
          onClick={() => setInputOpen(true)}
          className="tap rounded-xl border border-line bg-white py-2.5 text-[13px] font-bold text-ink"
        >
          직접 기록
        </button>
        <button
          type="button"
          onClick={() => setAuto((v) => !v)}
          className={`tap rounded-xl py-2.5 text-[13px] font-bold ${
            auto ? "bg-coral text-white" : "bg-mint-soft text-mint-dark"
          }`}
        >
          {auto ? "자동 정지" : "자동 걷기"}
        </button>
      </div>
      <p className="mt-2 text-center text-[10.5px] leading-relaxed text-sub">
        데모 모드예요. 실제 휴대폰 만보기와 연동되지 않고, 버튼으로 걸음을 기록합니다. ({percent}% 달성)
      </p>

      {inputOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 px-4 pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="걸음 직접 기록"
          onClick={() => setInputOpen(false)}
        >
          <div
            className="w-full max-w-[448px] animate-rise rounded-3xl bg-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[16px] font-bold">오늘 걸음 직접 기록</h3>
            <p className="mt-1 text-[12px] text-sub">만보기 화면에 찍힌 걸음 수를 그대로 적어 주세요.</p>
            <input
              autoFocus
              inputMode="numeric"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitManual();
              }}
              placeholder="예: 8450"
              className="mt-3 w-full rounded-xl border border-line bg-[#fafbfd] px-4 py-3 text-[18px] font-bold outline-none focus:border-gold"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setInputOpen(false)}
                className="tap rounded-xl border border-line py-3 text-[14px] font-bold text-sub"
              >
                취소
              </button>
              <button
                type="button"
                onClick={submitManual}
                className="tap rounded-xl bg-gold py-3 text-[14px] font-bold text-[#4a2c00]"
              >
                기록하기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
