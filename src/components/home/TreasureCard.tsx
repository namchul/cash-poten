"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TREASURE_DAILY_LIMIT } from "@/lib/data";
import { useCashPoten } from "@/lib/store";
import { useToast } from "@/components/Toast";

type Coin = { id: number; dx: number; delay: number };

function Chest({ shaking }: { shaking: boolean }) {
  return (
    <svg
      width="132"
      height="112"
      viewBox="0 0 132 112"
      className={shaking ? "animate-shake" : ""}
      aria-hidden
    >
      <defs>
        <linearGradient id="lidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcf5c" />
          <stop offset="100%" stopColor="#e59a00" />
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7b52b" />
          <stop offset="100%" stopColor="#c47a00" />
        </linearGradient>
      </defs>
      {/* 그림자 */}
      <ellipse cx="66" cy="105" rx="40" ry="6" fill="rgba(0,0,0,0.28)" />
      {/* 몸체 */}
      <rect x="18" y="50" width="96" height="52" rx="9" fill="url(#bodyGrad)" />
      <rect x="18" y="50" width="96" height="8" fill="rgba(0,0,0,0.12)" />
      {/* 세로 장식 */}
      <rect x="32" y="50" width="7" height="52" fill="#ffe9a8" opacity="0.75" />
      <rect x="93" y="50" width="7" height="52" fill="#ffe9a8" opacity="0.75" />
      {/* 뚜껑 */}
      <path d="M18 52c0-20 13-32 48-32s48 12 48 32H18Z" fill="url(#lidGrad)" />
      <path d="M18 52c0-20 13-32 48-32s48 12 48 32" fill="none" stroke="#fff2c9" strokeOpacity="0.55" strokeWidth="3" />
      <rect x="18" y="46" width="96" height="8" rx="4" fill="#fff2c9" opacity="0.85" />
      {/* 자물쇠 */}
      <rect x="56" y="58" width="20" height="17" rx="4" fill="#fff7e0" />
      <circle cx="66" cy="65" r="3.2" fill="#c47a00" />
      <rect x="64.6" y="66" width="2.8" height="5" rx="1.4" fill="#c47a00" />
      {/* 반짝임 */}
      <circle cx="34" cy="30" r="2.4" fill="#fff8dd" opacity="0.9" />
      <circle cx="99" cy="24" r="1.7" fill="#fff8dd" opacity="0.7" />
      <circle cx="86" cy="38" r="1.4" fill="#fff8dd" opacity="0.6" />
    </svg>
  );
}

function Countdown() {
  const [left, setLeft] = useState("--:--:--");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      const diff = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
      const h = String(Math.floor(diff / 3600)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      const s = String(diff % 60).padStart(2, "0");
      setLeft(`${h}:${m}:${s}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="cash-number text-[11px] font-semibold text-white/60">{left} 후 충전</span>;
}

export default function TreasureCard() {
  const { state, treasureLeft, claimTreasure } = useCashPoten();
  const showToast = useToast();
  const [coins, setCoins] = useState<Coin[]>([]);
  const [pop, setPop] = useState<{ id: number; text: string } | null>(null);
  const counter = useRef(0);
  const count = state.treasure.count;
  const percent = Math.min(100, (count / TREASURE_DAILY_LIMIT) * 100);
  const full = treasureLeft <= 0;

  const clearLater = useCallback((id: number) => {
    window.setTimeout(() => setCoins((prev) => prev.filter((c) => c.id !== id)), 1000);
  }, []);

  const tap = () => {
    const result = claimTreasure();
    if (!result.ok) {
      showToast(result.message, "warn");
      return;
    }
    counter.current += 1;
    const id = Date.now() + Math.random();
    const dx = Math.round((Math.random() - 0.5) * 120);
    setCoins((prev) => [...prev.slice(-14), { id, dx, delay: 0 }]);
    clearLater(id);
    setPop({ id, text: "+1" });
    window.setTimeout(() => setPop((p) => (p && p.id === id ? null : p)), 700);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(10);
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#2f3441] to-[#1c1f28] px-5 pb-4 pt-4 shadow-pop">
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-gold/20 blur-2xl"
        aria-hidden
      />
      <div className="relative flex items-center justify-between">
        <div>
          <h2 className="text-[15px] font-bold text-white">흔들리는 보물상자</h2>
          <p className="mt-0.5 text-[11.5px] text-white/60">톡톡 두드리면 캐시가 하나씩 나와요</p>
        </div>
        <div className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-gold">
          하루 {TREASURE_DAILY_LIMIT}회
        </div>
      </div>

      <button
        type="button"
        onClick={tap}
        aria-label={full ? "오늘 보물상자를 모두 열었습니다" : "보물상자 열기"}
        className={`relative mx-auto mt-1 flex w-full max-w-[260px] flex-col items-center justify-center rounded-2xl py-2 ${
          full ? "opacity-70" : "tap"
        }`}
      >
        <div className="relative">
          <span className="absolute left-1/2 top-1/2 -z-0 h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-spinGlow rounded-full bg-gold/25 blur-xl" aria-hidden />
          <Chest shaking={!full} />
          {coins.map((coin) => (
            <span
              key={coin.id}
              className="pointer-events-none absolute left-1/2 top-3 animate-coinfly text-[19px]"
              style={{ ["--cx" as string]: `${coin.dx}px` }}
              aria-hidden
            >
              🪙
            </span>
          ))}
          {pop && (
            <span
              key={pop.id}
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 animate-rise text-[15px] font-extrabold text-gold"
              aria-hidden
            >
              {pop.text}
            </span>
          )}
        </div>
        <span className={`mt-1 rounded-full px-3 py-1 text-[11.5px] font-bold ${full ? "bg-white/10 text-white/70" : "bg-gold text-[#3d2500]"}`}>
          {full ? "오늘은 다 열었어요" : "탭해서 +1캐시 받기"}
        </span>
      </button>

      <div className="mt-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-white/70">
          <span>
            오늘 <span className="cash-number text-gold">{count}</span> / {TREASURE_DAILY_LIMIT}회
          </span>
          {full ? <Countdown /> : <span>남은 {treasureLeft}회</span>}
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/12">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ffd479] to-[#f08c00] transition-[width] duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
