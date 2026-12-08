"use client";

import Link from "next/link";
import StepCard from "@/components/home/StepCard";
import TreasureCard from "@/components/home/TreasureCard";
import { ROULETTE_DAILY_LIMIT } from "@/lib/data";
import { formatNumber, weekdayLabel } from "@/lib/date";
import { useCashPoten } from "@/lib/store";

function useTodayEarned(): number {
  const { state } = useCashPoten();
  const [y, m, d] = state.steps.date.split("-").map(Number);
  const start = new Date(y, (m ?? 1) - 1, d ?? 1).getTime();
  return state.history
    .filter((h) => h.kind === "earn" && h.at >= start)
    .reduce((sum, h) => sum + h.amount, 0);
}

export default function HomePage() {
  const { state, today, ready } = useCashPoten();
  const todayEarned = useTodayEarned();
  const now = new Date();
  const dateLabel = `${now.getMonth() + 1}월 ${now.getDate()}일 ${weekdayLabel(now)}요일`;

  const missions = [
    {
      href: "/missions#attendance",
      emoji: "📅",
      title: "출석체크",
      done: state.attendance.lastDate === today,
      reward: "최대 +50",
    },
    {
      href: "/missions#quiz",
      emoji: "🧠",
      title: "오늘의 퀴즈",
      done: state.quiz.solved,
      reward: "+10",
    },
    {
      href: "/missions#roulette",
      emoji: "🎯",
      title: "행운 룰렛",
      done: state.roulette.spins >= ROULETTE_DAILY_LIMIT,
      reward: `${ROULETTE_DAILY_LIMIT - state.roulette.spins}회 남음`,
    },
  ];

  return (
    <div className="space-y-3.5">
      <section className="hero-bg -mx-4 -mt-3 px-4 pb-2 pt-5">
        <p className="text-[12px] font-semibold text-gold-dark">{dateLabel}</p>
        <h1 className="mt-1 text-[22px] font-extrabold leading-snug tracking-tight">
          {state.nickname}님,
          <br />
          오늘도 캐시 모아볼까요? 🪙
        </h1>
        <div className="mt-3 flex gap-2">
          <div className="flex-1 rounded-2xl bg-white/80 px-3 py-2.5 ring-1 ring-line/70">
            <p className="text-[10.5px] font-semibold text-sub">보유 캐시</p>
            <p className="cash-number text-[17px] font-extrabold text-ink">
              {ready ? formatNumber(state.cash) : 0}
            </p>
          </div>
          <div className="flex-1 rounded-2xl bg-white/80 px-3 py-2.5 ring-1 ring-line/70">
            <p className="text-[10.5px] font-semibold text-sub">오늘 모은 캐시</p>
            <p className="cash-number text-[17px] font-extrabold text-gold-dark">
              +{formatNumber(todayEarned)}
            </p>
          </div>
          <div className="flex-1 rounded-2xl bg-white/80 px-3 py-2.5 ring-1 ring-line/70">
            <p className="text-[10.5px] font-semibold text-sub">연속 출석</p>
            <p className="cash-number text-[17px] font-extrabold text-mint-dark">
              {state.attendance.streak}일
            </p>
          </div>
        </div>
      </section>

      <StepCard />

      <TreasureCard />

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[15px] font-bold">오늘의 미션</h2>
          <Link href="/missions" className="text-[12px] font-semibold text-sub underline-offset-2 hover:underline">
            전체 보기
          </Link>
        </div>
        <ul className="space-y-2">
          {missions.map((m) => (
            <li key={m.title}>
              <Link
                href={m.href}
                className="tap flex items-center gap-3 rounded-2xl bg-[#fafbfd] px-3 py-2.5 ring-1 ring-line/50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[17px] shadow-card">
                  {m.emoji}
                </span>
                <span className="flex-1">
                  <span className="block text-[13.5px] font-bold">{m.title}</span>
                  <span className="block text-[11px] text-sub">{m.reward}</span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                    m.done ? "bg-mint-soft text-mint-dark" : "bg-gold-soft text-[#8a5100]"
                  }`}
                >
                  {m.done ? "완료" : "하기"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-[#f4f7ff] p-4 ring-1 ring-[#e3eaff]">
        <p className="text-[11px] font-bold text-[#3f5bd9]">제휴 미션</p>
        <p className="mt-1 text-[14px] font-bold leading-snug">
          베베숲 특가 · 차이나포텐 직구 구경하고
          <br />
          캐시도 같이 받아가세요
        </p>
        <Link
          href="/missions#partners"
          className="tap mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[12px] font-bold text-[#3f5bd9] shadow-card"
        >
          미션 보러 가기 <span aria-hidden>→</span>
        </Link>
      </section>

      <p className="px-1 pb-1 text-center text-[10.5px] leading-relaxed text-sub">
        캐시포텐은 <strong className="font-bold">데모·이벤트용 앱</strong>이에요. 실제 기프티콘 발송이나 현금
        지급은 이루어지지 않으며, 모든 기록은 이 기기 브라우저에만 저장됩니다.
      </p>
    </div>
  );
}
