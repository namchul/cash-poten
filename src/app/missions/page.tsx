"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ATTENDANCE_REWARDS,
  PARTNER_MISSIONS,
  ROULETTE_DAILY_LIMIT,
  ROULETTE_SLICES,
  quizOfDay,
} from "@/lib/data";
import { formatNumber, todayKey } from "@/lib/date";
import { useCashPoten } from "@/lib/store";
import { useToast } from "@/components/Toast";

function SectionTitle({ id, title, desc, badge }: { id: string; title: string; desc: string; badge?: string }) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="flex items-center gap-2">
        <h2 className="text-[16px] font-extrabold tracking-tight">{title}</h2>
        {badge && (
          <span className="rounded-full bg-gold-soft px-2 py-0.5 text-[10px] font-bold text-[#8a5100]">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-0.5 text-[11.5px] text-sub">{desc}</p>
    </div>
  );
}

function AttendanceCard() {
  const { state, today, checkIn } = useCashPoten();
  const showToast = useToast();
  const checked = state.attendance.lastDate === today;
  // 이미 출석한 날의 순번(1~7)과, 지금 받을 수 있는(또는 다음) 날의 순번
  const doneCycleDay = ((state.attendance.streak - 1) % 7 + 7) % 7 + 1;
  const nextDay = checked ? (doneCycleDay % 7) + 1 : (state.attendance.streak % 7) + 1;

  const handle = () => {
    const result = checkIn();
    showToast(result.message, result.ok ? "coin" : "warn");
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
      <SectionTitle
        id="attendance"
        title="매일 출석체크"
        desc="7일 연속 출석하면 보너스 캐시가 커져요."
        badge={checked ? "완료" : "미완료"}
      />
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {ATTENDANCE_REWARDS.map((reward, i) => {
          const day = i + 1;
          const passed = checked ? day <= doneCycleDay : day < nextDay;
          const isToday = day === nextDay;
          return (
            <div
              key={day}
              className={`flex flex-col items-center rounded-xl py-2 ${
                passed
                  ? "bg-gold-soft"
                  : isToday
                    ? "bg-gold-soft ring-2 ring-gold"
                    : isToday
                    ? "bg-gold-soft ring-2 ring-gold"
                    : "bg-[#fafbfd] ring-1 ring-line/60"
              }`}
            >
              <span className="text-[9.5px] font-bold text-sub">{day}일</span>
              <span className="mt-1 text-[13px]" aria-hidden>
                {day === 7 ? "🎁" : passed ? "🪙" : "○"}
              </span>
              <span className="cash-number mt-0.5 text-[10px] font-extrabold text-gold-dark">
                +{reward}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 rounded-xl bg-[#fafbfd] px-3 py-2 text-[11.5px] font-semibold text-sub">
          연속 <span className="text-ink">{state.attendance.streak}일</span> · 다음 보상{" "}
          <span className="text-gold-dark">+{ATTENDANCE_REWARDS[nextDay - 1]}캐시</span>
        </div>
        <button
          type="button"
          onClick={handle}
          disabled={checked}
          className={`tap shrink-0 rounded-xl px-4 py-2.5 text-[13px] font-bold ${
            checked ? "bg-[#f1f3f7] text-sub" : "bg-gold text-[#4a2c00] shadow-coin"
          }`}
        >
          {checked ? "출석 완료" : "출석하기"}
        </button>
      </div>
    </section>
  );
}

function QuizCard() {
  const { state, answerQuiz } = useCashPoten();
  const showToast = useToast();
  const quiz = useMemo(() => quizOfDay(state.quiz.date), [state.quiz.date]);
  const solved = state.quiz.solved;
  const choice = state.quiz.choice;

  const pick = (index: number) => {
    if (solved) return;
    const result = answerQuiz(index);
    showToast(result.message, result.ok ? "coin" : "warn");
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
      <SectionTitle
        id="quiz"
        title="오늘의 상식·경제 퀴즈"
        desc="하루 한 문제, 정답이면 +10캐시"
        badge={solved ? "완료" : quiz.category}
      />
      <p className="mt-3 rounded-2xl bg-[#fafbfd] p-3.5 text-[13.5px] font-bold leading-relaxed">
        Q. {quiz.question}
      </p>
      <ul className="mt-2 space-y-1.5">
        {quiz.options.map((option, index) => {
          const isAnswer = solved && index === quiz.answer;
          const isWrongPick = solved && index === choice && index !== quiz.answer;
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => pick(index)}
                disabled={solved}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-semibold ring-1 transition-colors ${
                  isAnswer
                    ? "bg-mint-soft text-mint-dark ring-mint/40"
                    : isWrongPick
                      ? "bg-[#fff0ee] text-coral ring-coral/30"
                      : "bg-white text-ink ring-line hover:bg-[#fafbfd]"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                    isAnswer ? "bg-mint text-white" : isWrongPick ? "bg-coral text-white" : "bg-[#f1f3f7] text-sub"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="flex-1">{option}</span>
                {isAnswer && <span aria-hidden>⭕</span>}
                {isWrongPick && <span aria-hidden>❌</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {solved && (
        <div className="mt-3 animate-rise rounded-2xl bg-gold-soft/60 p-3">
          <p className="text-[11.5px] font-bold text-[#8a5100]">
            {choice === quiz.answer ? "정답이에요! +10캐시 적립" : "오답이에요. 내일 다시 도전!"}
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#6b5636]">{quiz.explain}</p>
        </div>
      )}
    </section>
  );
}

const WHEEL_SIZE = 236;
const WHEEL_R = 112;

function wheelPoint(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: WHEEL_SIZE / 2 + radius * Math.cos(rad), y: WHEEL_SIZE / 2 + radius * Math.sin(rad) };
}

function slicePath(index: number, total: number) {
  const step = 360 / total;
  const a0 = index * step;
  const a1 = (index + 1) * step;
  const p0 = wheelPoint(a0, WHEEL_R);
  const p1 = wheelPoint(a1, WHEEL_R);
  const center = WHEEL_SIZE / 2;
  return `M ${center} ${center} L ${p0.x} ${p0.y} A ${WHEEL_R} ${WHEEL_R} 0 0 1 ${p1.x} ${p1.y} Z`;
}

function RouletteCard() {
  const { rouletteLeft, spinRoulette } = useCashPoten();
  const showToast = useToast();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const spin = () => {
    if (spinning) return;
    const outcome = spinRoulette();
    if (!outcome.ok) {
      showToast(outcome.message, "warn");
      return;
    }
    setResult(null);
    setSpinning(true);
    const total = ROULETTE_SLICES.length;
    const targetMod = (360 - (outcome.index + 0.5) * (360 / total)) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = ((targetMod - currentMod) % 360 + 360) % 360;
    setRotation(rotation + 360 * 4 + delta);
    timer.current = window.setTimeout(() => {
      setSpinning(false);
      setResult(outcome.amount);
      showToast(outcome.message, "coin");
    }, 3900);
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
      <SectionTitle
        id="roulette"
        title="행운 룰렛"
        desc={`하루 ${ROULETTE_DAILY_LIMIT}회, 최대 +50캐시`}
        badge={`${rouletteLeft}회 남음`}
      />

      <div className="relative mx-auto mt-3" style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}>
        <div className="absolute left-1/2 top-[-10px] z-10 -translate-x-1/2" aria-hidden>
          <span className="absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2 border-x-[13px] border-t-[21px] border-x-transparent border-t-white" />
          <span className="absolute left-1/2 top-[3px] h-0 w-0 -translate-x-1/2 border-x-[9px] border-t-[15px] border-x-transparent border-t-ink" />
        </div>
        <div
          className="relative h-full w-full rounded-full shadow-[0_8px_24px_rgba(240,140,0,0.25)]"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? "transform 3.8s cubic-bezier(.16,.84,.3,1)" : undefined,
          }}
        >
          <svg width={WHEEL_SIZE} height={WHEEL_SIZE} aria-hidden>
            {ROULETTE_SLICES.map((slice, index) => (
              <path key={index} d={slicePath(index, ROULETTE_SLICES.length)} fill={slice.color} stroke="#fff" strokeWidth="1.5" />
            ))}
            {ROULETTE_SLICES.map((slice, index) => {
              const step = 360 / ROULETTE_SLICES.length;
              const mid = index * step + step / 2;
              const p = wheelPoint(mid, WHEEL_R * 0.66);
              return (
                <text
                  key={`label-${index}`}
                  x={p.x}
                  y={p.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#5e3a00"
                  transform={`rotate(${mid} ${p.x} ${p.y})`}
                >
                  {slice.label}
                </text>
              );
            })}
            <circle cx={WHEEL_SIZE / 2} cy={WHEEL_SIZE / 2} r={112} fill="none" stroke="#ffe0a3" strokeWidth="5" />
          </svg>
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[15px] font-black text-gold-dark shadow-pop">
            🪙
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#fafbfd] px-3 py-2">
        <span className="text-[11.5px] font-semibold text-sub">
          {result !== null ? (
            <>
              이번 결과 <span className="text-gold-dark">+{formatNumber(result)}캐시</span>
            </>
          ) : (
            "버튼을 눌러 룰렛을 돌려 보세요"
          )}
        </span>
        <button
          type="button"
          onClick={spin}
          disabled={spinning || rouletteLeft <= 0}
          className={`tap rounded-xl px-4 py-2.5 text-[13px] font-bold ${
            spinning || rouletteLeft <= 0
              ? "bg-[#f1f3f7] text-sub"
              : "bg-gold text-[#4a2c00] shadow-coin"
          }`}
        >
          {spinning ? "돌아가는 중…" : rouletteLeft <= 0 ? "내일 다시" : "룰렛 돌리기"}
        </button>
      </div>
    </section>
  );
}

function PartnerMissions() {
  const { state, claimPartner } = useCashPoten();
  const showToast = useToast();
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const today = todayKey();

  const open = (id: string, url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    setVisited((prev) => ({ ...prev, [id]: true }));
  };

  const claim = (id: string) => {
    const result = claimPartner(id);
    showToast(result.message, result.ok ? "coin" : "warn");
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
      <SectionTitle
        id="partners"
        title="제휴 추천 미션"
        desc="제휴 페이지를 구경하고 캐시를 받아요. 광고·제휴 링크가 포함되어 있어요."
      />
      <ul className="mt-3 space-y-2">
        {PARTNER_MISSIONS.map((mission) => {
          const claimed = state.partners[mission.id] === today;
          const didVisit = visited[mission.id];
          return (
            <li key={mission.id} className="rounded-2xl p-3 ring-1 ring-line/60" style={{ background: mission.color }}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[19px] shadow-card" aria-hidden>
                  {mission.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-extrabold leading-snug">{mission.title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-sub">{mission.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2 py-1 text-[10.5px] font-extrabold text-gold-dark shadow-card">
                  {mission.highlight}
                </span>
              </div>
              <div className="mt-2.5 flex gap-2">
                <button
                  type="button"
                  onClick={() => open(mission.id, mission.url)}
                  className="tap flex-1 rounded-xl bg-white py-2 text-[12px] font-bold text-ink ring-1 ring-line"
                >
                  구경하기 ↗
                </button>
                <button
                  type="button"
                  onClick={() => claim(mission.id)}
                  disabled={claimed || !didVisit}
                  className={`tap flex-1 rounded-xl py-2 text-[12px] font-bold ${
                    claimed
                      ? "bg-[#f1f3f7] text-sub"
                      : didVisit
                        ? "bg-gold text-[#4a2c00] shadow-coin"
                        : "bg-white/70 text-sub ring-1 ring-line"
                  }`}
                >
                  {claimed ? "오늘 적립 완료" : didVisit ? `+${mission.reward}캐시 받기` : "구경 후 적립"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[10px] leading-relaxed text-sub">
        쿠팡파트너스·차이나포텐 제휴 링크를 통해 구매가 이루어질 경우 캐시포텐 운영자에게 일정 수익이 발생할 수
        있습니다. 구매 가격은 동일합니다.
      </p>
    </section>
  );
}

export default function MissionsPage() {
  return (
    <div className="space-y-3.5">
      <div className="hero-bg -mx-4 -mt-3 px-4 pb-2 pt-5">
        <h1 className="text-[21px] font-extrabold tracking-tight">미션 &amp; 적립</h1>
        <p className="mt-1 text-[12px] text-sub">하루 한 번씩 챙기면 캐시가 쌓여요.</p>
      </div>
      <AttendanceCard />
      <QuizCard />
      <RouletteCard />
      <PartnerMissions />
    </div>
  );
}
