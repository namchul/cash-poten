import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리 안내 | 캐시포텐",
  description: "캐시포텐이 어떤 정보를 저장하고 어떤 정보를 저장하지 않는지 안내합니다.",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-3.5 pb-4">
      <div className="hero-bg -mx-4 -mt-3 px-4 pb-2 pt-5">
        <h1 className="text-[21px] font-extrabold tracking-tight">개인정보 처리 안내</h1>
        <p className="mt-1 text-[12px] text-sub">캐시포텐은 회원가입 없이 동작하는 데모 앱입니다.</p>
      </div>

      <section className="space-y-4 rounded-3xl bg-white p-5 text-[12.5px] leading-relaxed shadow-card ring-1 ring-line/60">
        <div>
          <h2 className="text-[14px] font-extrabold">1. 서버로 보내지 않습니다</h2>
          <p className="mt-1 text-sub">
            캐시포텐은 별도 서버·데이터베이스 없이 브라우저에서만 동작합니다. 이름, 전화번호, 위치, 걸음수
            원본 등 개인을 식별할 수 있는 정보를 수집하거나 전송하지 않습니다.
          </p>
        </div>
        <div>
          <h2 className="text-[14px] font-extrabold">2. 기기에 저장되는 정보</h2>
          <p className="mt-1 text-sub">
            보유 캐시, 걸음 기록, 미션 참여 여부, 교환한 쿠폰 번호, 적립 내역이 브라우저의 localStorage에
            저장됩니다. 브라우저 데이터를 지우거나 &lsquo;초기화&rsquo;를 누르면 함께 삭제됩니다.
          </p>
        </div>
        <div>
          <h2 className="text-[14px] font-extrabold">3. 제휴 링크</h2>
          <p className="mt-1 text-sub">
            &lsquo;제휴 추천 미션&rsquo;의 링크(쿠팡파트너스, 차이나포텐)를 누르면 외부 사이트로 이동합니다.
            이동한 사이트의 개인정보 처리 방침이 적용되며, 제휴 링크를 통한 구매 시 운영자에게 수익이 발생할
            수 있습니다.
          </p>
        </div>
        <div>
          <h2 className="text-[14px] font-extrabold">4. 광고</h2>
          <p className="mt-1 text-sub">
            현재 캐시포텐에는 구글 애드센스 등 제3자 광고 스크립트가 포함되어 있지 않습니다.
          </p>
        </div>
        <div>
          <h2 className="text-[14px] font-extrabold">5. 데모 안내</h2>
          <p className="mt-1 text-sub">
            캐시와 쿠폰은 실제 금전 가치가 없으며, 실제 기프티콘 발송·현금 지급은 이루어지지 않습니다.
          </p>
        </div>
      </section>

      <Link href="/me" className="tap block rounded-2xl bg-white py-3 text-center text-[13px] font-bold shadow-card ring-1 ring-line/60">
        ← 내 정보로 돌아가기
      </Link>
    </div>
  );
}
