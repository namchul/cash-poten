"use client";

import Link from "next/link";
import { useState } from "react";
import { STORE_ITEMS, type StoreItem } from "@/lib/data";
import { formatNumber } from "@/lib/date";
import { useCashPoten } from "@/lib/store";
import { useToast } from "@/components/Toast";
import type { Coupon } from "@/lib/types";

function GiftCard({ item, affordable, onPick }: { item: StoreItem; affordable: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="tap flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-card ring-1 ring-line/60"
    >
      <div className="relative flex h-[86px] items-center justify-center" style={{ backgroundColor: item.color }}>
        <span className="text-[34px] drop-shadow-sm" aria-hidden>
          {item.emoji}
        </span>
        {item.tag && (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-extrabold text-ink">
            {item.tag}
          </span>
        )}
        <span className="absolute bottom-2 right-2 rounded-md bg-black/25 px-1.5 py-0.5 text-[9.5px] font-bold text-white">
          {item.value}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <p className="text-[10.5px] font-bold text-sub">{item.brand}</p>
        <p className="mt-0.5 line-clamp-2 flex-1 text-[12.5px] font-bold leading-snug">{item.title}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className={`cash-number text-[13px] font-extrabold ${affordable ? "text-ink" : "text-sub"}`}>
            🪙 {formatNumber(item.price)}
          </span>
          <span
            className={`rounded-full px-2 py-1 text-[10px] font-bold ${
              affordable ? "bg-gold-soft text-[#8a5100]" : "bg-[#f1f3f7] text-sub"
            }`}
          >
            {affordable ? "교환 가능" : "캐시 부족"}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function StorePage() {
  const { state, cash, redeem } = useCashPoten();
  const showToast = useToast();
  const [selected, setSelected] = useState<StoreItem | null>(null);
  const [done, setDone] = useState<{ item: StoreItem; coupon: Coupon } | null>(null);

  const pick = (item: StoreItem) => {
    if (cash < item.price) {
      showToast(`${formatNumber(item.price - cash)}캐시가 더 필요해요.`, "warn");
      return;
    }
    setSelected(item);
  };

  const confirm = () => {
    if (!selected) return;
    const result = redeem(selected);
    if (!result.ok || !result.coupon) {
      showToast(result.message, "warn");
      setSelected(null);
      return;
    }
    setDone({ item: selected, coupon: result.coupon });
    setSelected(null);
    showToast(result.message, "coin");
  };

  return (
    <div className="space-y-3.5">
      <div className="hero-bg -mx-4 -mt-3 px-4 pb-2 pt-5">
        <h1 className="text-[21px] font-extrabold tracking-tight">기프티콘 상점</h1>
        <p className="mt-1 text-[12px] text-sub">
          모은 캐시로 바꿔 보세요. 보유 <span className="font-bold text-gold-dark">{formatNumber(cash)}캐시</span>
        </p>
      </div>

      <div className="rounded-2xl bg-[#fff7e8] p-3 ring-1 ring-[#ffe3b0]">
        <p className="text-[11px] font-extrabold text-[#8a5100]">ⓘ 데모·이벤트 모드 안내</p>
        <p className="mt-1 text-[10.5px] leading-relaxed text-[#7a6034]">
          지금은 실제 기프티콘 발송이 없는 <strong className="font-bold">데모 모드</strong>입니다. 교환하면
          쿠폰 번호가 발급되어 <strong className="font-bold">내 쿠폰</strong>에 저장되지만, 매장에서 사용할 수
          있는 실제 상품권은 아닙니다. 정식 오픈 시 공지로 안내드릴게요.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {STORE_ITEMS.map((item) => (
          <GiftCard key={item.id} item={item} affordable={cash >= item.price} onPick={() => pick(item)} />
        ))}
      </div>

      <Link
        href="/me#coupons"
        className="tap flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-[12.5px] font-bold shadow-card ring-1 ring-line/60"
      >
        <span>🎟️ 내 쿠폰함 ({state.coupons.length}장)</span>
        <span aria-hidden className="text-sub">→</span>
      </Link>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 px-4 pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="교환 확인"
          onClick={() => setSelected(null)}
        >
          <div className="w-full max-w-[448px] animate-rise rounded-3xl bg-white p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-[24px]"
                style={{ backgroundColor: selected.color }}
                aria-hidden
              >
                {selected.emoji}
              </span>
              <div>
                <p className="text-[11px] font-bold text-sub">{selected.brand}</p>
                <p className="text-[15px] font-extrabold">{selected.title}</p>
              </div>
            </div>
            <dl className="mt-4 space-y-1.5 rounded-2xl bg-[#fafbfd] p-3 text-[12px]">
              <div className="flex justify-between">
                <dt className="text-sub">사용 캐시</dt>
                <dd className="cash-number font-bold">{formatNumber(selected.price)}캐시</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sub">교환 후 잔액</dt>
                <dd className="cash-number font-bold">{formatNumber(cash - selected.price)}캐시</dd>
              </div>
            </dl>
            <p className="mt-2 text-[10.5px] leading-relaxed text-sub">
              데모 모드에서는 실제 상품권이 발급되지 않으며, 쿠폰 번호만 기기에 저장됩니다.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="tap rounded-xl border border-line py-3 text-[14px] font-bold text-sub"
              >
                취소
              </button>
              <button
                type="button"
                onClick={confirm}
                className="tap rounded-xl bg-gold py-3 text-[14px] font-bold text-[#4a2c00]"
              >
                교환하기
              </button>
            </div>
          </div>
        </div>
      )}

      {done && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-5"
          role="dialog"
          aria-modal="true"
          aria-label="교환 완료"
          onClick={() => setDone(null)}
        >
          <div className="w-full max-w-[380px] animate-rise rounded-3xl bg-white p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint-soft text-[26px]" aria-hidden>
              🎟️
            </div>
            <h3 className="mt-3 text-[17px] font-extrabold">교환 완료!</h3>
            <p className="mt-1 text-[12px] text-sub">{done.item.title}</p>
            <p className="mt-3 rounded-xl bg-[#fafbfd] px-3 py-2.5 text-[15px] font-extrabold tracking-wider text-ink ring-1 ring-line">
              {done.coupon.code}
            </p>
            <p className="mt-2 text-[10.5px] leading-relaxed text-sub">
              쿠폰 번호가 내 쿠폰함에 저장되었어요. (데모 모드 · 실제 사용 불가)
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/me#coupons"
                className="tap rounded-xl border border-line py-2.5 text-[13px] font-bold text-ink"
              >
                내 쿠폰 보기
              </Link>
              <button
                type="button"
                onClick={() => setDone(null)}
                className="tap rounded-xl bg-ink py-2.5 text-[13px] font-bold text-white"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
