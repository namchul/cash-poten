"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDateTime, formatNumber } from "@/lib/date";
import { useCashPoten } from "@/lib/store";
import { useToast } from "@/components/Toast";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function MePage() {
  const { state, ready, resetAll, setNickname, addDemoCash } = useCashPoten();
  const showToast = useToast();
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.nickname);
  const [confirmReset, setConfirmReset] = useState(false);
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const install = async () => {
    if (!installEvent) {
      showToast("브라우저 메뉴에서 '홈 화면에 추가'를 눌러 주세요.", "warn");
      return;
    }
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") {
      setInstalled(true);
      showToast("홈 화면에 추가했어요!", "coin");
    }
    setInstallEvent(null);
  };

  const saveNickname = () => {
    if (!nameDraft.trim()) {
      showToast("닉네임을 입력해 주세요.", "warn");
      return;
    }
    setNickname(nameDraft);
    setEditing(false);
    showToast("닉네임을 저장했어요.");
  };

  return (
    <div className="space-y-3.5">
      <div className="hero-bg -mx-4 -mt-3 px-4 pb-2 pt-5">
        <h1 className="text-[21px] font-extrabold tracking-tight">내 정보</h1>
        <p className="mt-1 text-[12px] text-sub">적립 내역과 쿠폰함을 한눈에 확인하세요.</p>
      </div>

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <div className="flex items-center gap-3">
          <span className="coin-shine flex h-14 w-14 items-center justify-center rounded-full text-[22px]" aria-hidden>
            🪙
          </span>
          <div className="min-w-0 flex-1">
            {editing ? (
              <div className="flex gap-2">
                <input
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  maxLength={12}
                  className="w-full rounded-lg border border-line px-2 py-1.5 text-[14px] font-bold outline-none focus:border-gold"
                />
                <button type="button" onClick={saveNickname} className="shrink-0 rounded-lg bg-gold px-2.5 py-1.5 text-[12px] font-bold text-[#4a2c00]">
                  저장
                </button>
              </div>
            ) : (
              <p className="truncate text-[16px] font-extrabold">{ready ? state.nickname : "캐시포텐 유저"}</p>
            )}
            <p className="mt-0.5 text-[11px] text-sub">
              {ready ? `${new Date(state.createdAt).getFullYear()}년부터 캐시 모으는 중` : "불러오는 중…"}
            </p>
          </div>
          {!editing && (
            <button
              type="button"
              onClick={() => {
                setNameDraft(state.nickname);
                setEditing(true);
              }}
              className="shrink-0 rounded-lg bg-[#fafbfd] px-2.5 py-1.5 text-[11px] font-bold text-sub ring-1 ring-line"
            >
              수정
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x divide-line rounded-2xl bg-[#fafbfd] py-3 text-center">
          <div>
            <p className="text-[10.5px] font-semibold text-sub">보유 캐시</p>
            <p className="cash-number text-[16px] font-extrabold">{formatNumber(state.cash)}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold text-sub">누적 적립</p>
            <p className="cash-number text-[16px] font-extrabold text-gold-dark">+{formatNumber(state.totalEarned)}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold text-sub">교환 사용</p>
            <p className="cash-number text-[16px] font-extrabold text-sub">-{formatNumber(state.totalSpent)}</p>
          </div>
        </div>
      </section>

      <section id="coupons" className="scroll-mt-20 rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-extrabold">내 쿠폰함</h2>
          <span className="rounded-full bg-[#fafbfd] px-2 py-0.5 text-[10.5px] font-bold text-sub">
            {state.coupons.length}장
          </span>
        </div>
        {state.coupons.length === 0 ? (
          <div className="mt-3 rounded-2xl bg-[#fafbfd] py-7 text-center">
            <p className="text-[26px]" aria-hidden>
              🎟️
            </p>
            <p className="mt-1 text-[12px] font-semibold text-sub">아직 교환한 쿠폰이 없어요.</p>
            <Link href="/store" className="mt-2 inline-block rounded-full bg-gold px-3.5 py-2 text-[12px] font-bold text-[#4a2c00]">
              상점 구경하기
            </Link>
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {state.coupons.map((coupon) => (
              <li key={coupon.id} className="rounded-2xl border border-dashed border-[#ffd79a] bg-[#fffdf7] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-sub">{coupon.brand}</span>
                  <span className="text-[10px] text-sub">{formatDateTime(coupon.at)}</span>
                </div>
                <p className="mt-0.5 text-[13px] font-bold">{coupon.title}</p>
                <p className="cash-number mt-1.5 rounded-lg bg-white px-2 py-1.5 text-center text-[13px] font-extrabold tracking-wider ring-1 ring-line">
                  {coupon.code}
                </p>
                <p className="mt-1 text-[9.5px] text-sub">데모 모드 발급 · 실제 매장 사용 불가</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <h2 className="text-[15px] font-extrabold">적립·사용 내역</h2>
        {state.history.length === 0 ? (
          <p className="mt-3 rounded-2xl bg-[#fafbfd] py-6 text-center text-[12px] font-semibold text-sub">
            아직 내역이 없어요. 홈에서 보물상자를 열어 보세요!
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-line/70">
            {state.history.slice(0, 30).map((entry) => (
              <li key={entry.id} className="flex items-center gap-3 py-2.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] ${
                    entry.kind === "earn" ? "bg-mint-soft" : "bg-[#f1f3f7]"
                  }`}
                  aria-hidden
                >
                  {entry.kind === "earn" ? "＋" : "－"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold">{entry.title}</p>
                  <p className="text-[10px] text-sub">{formatDateTime(entry.at)}</p>
                </div>
                <span
                  className={`cash-number text-[13px] font-extrabold ${
                    entry.kind === "earn" ? "text-mint-dark" : "text-sub"
                  }`}
                >
                  {entry.kind === "earn" ? "+" : "-"}
                  {formatNumber(entry.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
        {state.history.length > 30 && (
          <p className="mt-2 text-center text-[10.5px] text-sub">최근 30건만 표시됩니다.</p>
        )}
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <h2 className="text-[15px] font-extrabold">홈 화면에 앱으로 추가</h2>
        <p className="mt-1 text-[11.5px] leading-relaxed text-sub">
          캐시포텐은 설치 없이 쓰는 PWA 앱이에요. 홈 화면에 추가하면 앱처럼 열려요.
        </p>
        <div className="mt-3 grid gap-2">
          <button
            type="button"
            onClick={install}
            className="tap rounded-xl bg-ink py-2.5 text-[13px] font-bold text-white"
          >
            {installed ? "이미 앱으로 설치됨" : "앱으로 설치하기"}
          </button>
          <div className="rounded-2xl bg-[#fafbfd] p-3 text-[11px] leading-relaxed text-sub">
            <p className="font-bold text-ink">아이폰(Safari)</p>
            <p>공유 버튼 → &lsquo;홈 화면에 추가&rsquo; → 추가</p>
            <p className="mt-2 font-bold text-ink">안드로이드(Chrome)</p>
            <p>우측 상단 ⋮ → &lsquo;앱 설치&rsquo; 또는 &lsquo;홈 화면에 추가&rsquo;</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <h2 className="text-[15px] font-extrabold">데모 도구</h2>
        <p className="mt-1 text-[11.5px] leading-relaxed text-sub">
          상점 교환 흐름을 바로 체험할 수 있도록 테스트용 캐시를 충전합니다. 실제 가치가 없는 데모 캐시입니다.
        </p>
        <button
          type="button"
          onClick={() => showToast(addDemoCash(1500).message, "coin")}
          className="tap mt-3 w-full rounded-xl bg-gold-soft py-2.5 text-[12.5px] font-bold text-[#8a5100] ring-1 ring-[#ffe3b0]"
        >
          데모 캐시 +1,500 충전
        </button>
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-card ring-1 ring-line/60">
        <h2 className="text-[15px] font-extrabold">앱 정보</h2>
        <ul className="mt-2 divide-y divide-line/70 text-[12.5px]">
          <li className="flex items-center justify-between py-2.5">
            <span className="text-sub">버전</span>
            <span className="font-semibold">1.0.0 (데모)</span>
          </li>
          <li className="flex items-center justify-between py-2.5">
            <span className="text-sub">데이터 저장</span>
            <span className="font-semibold">이 기기 브라우저에만 저장</span>
          </li>
          <li>
            <Link href="/privacy" className="flex items-center justify-between py-2.5">
              <span className="text-sub">개인정보 처리 안내</span>
              <span aria-hidden>→</span>
            </Link>
          </li>
          <li>
            <Link href="/missions" className="flex items-center justify-between py-2.5">
              <span className="text-sub">미션 &amp; 적립</span>
              <span aria-hidden>→</span>
            </Link>
          </li>
        </ul>
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="mt-3 w-full rounded-xl border border-line py-2.5 text-[12.5px] font-bold text-coral"
        >
          캐시·기록 모두 초기화
        </button>
      </section>

      <p className="px-2 pb-2 text-center text-[10px] leading-relaxed text-sub">
        캐시포텐은 개인 프로젝트로 만든 데모 리워드 앱입니다. 실제 캐시 지급·기프티콘 발송은 없으며, 광고
        수익과 제휴 링크로 운영됩니다.
      </p>

      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-5" role="dialog" aria-modal="true" aria-label="초기화 확인">
          <div className="w-full max-w-[360px] animate-rise rounded-3xl bg-white p-5">
            <h3 className="text-[16px] font-extrabold">정말 초기화할까요?</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-sub">
              모은 캐시 {formatNumber(state.cash)}개와 쿠폰 {state.coupons.length}장, 적립 내역이 모두
              사라져요. 되돌릴 수 없습니다.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="tap rounded-xl border border-line py-2.5 text-[13px] font-bold text-sub"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  showToast("모든 기록을 초기화했어요.");
                }}
                className="tap rounded-xl bg-coral py-2.5 text-[13px] font-bold text-white"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
