"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCashPoten } from "@/lib/store";
import { formatNumber } from "@/lib/date";

const NAV = [
  { href: "/", label: "홈", icon: "home" },
  { href: "/missions", label: "미션", icon: "gift" },
  { href: "/store", label: "상점", icon: "store" },
  { href: "/me", label: "내 정보", icon: "user" },
] as const;

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const stroke = active ? "#1a1d24" : "#9aa0ac";
  const fill = active ? "#ffb020" : "none";
  switch (name) {
    case "home":
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9.4Z"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill={active ? "#ffe9bf" : "none"}
          />
        </svg>
      );
    case "gift":
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3.5" y="9" width="17" height="11" rx="2" stroke={stroke} strokeWidth="1.7" fill={fill === "none" ? "none" : "#ffe9bf"} />
          <path d="M3.5 13h17M12 9v11" stroke={stroke} strokeWidth="1.7" />
          <path d="M12 9S10.8 5 8.6 5.4C6.9 5.7 7 8.2 8.9 9H12Zm0 0s1.2-4 3.4-3.6c1.7.3 1.6 2.8-.3 3.6H12Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "store":
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 9.5 5.6 4h12.8L20 9.5" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M4.5 9.5V20h15V9.5" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" fill={fill === "none" ? "none" : "#ffe9bf"} />
          <path d="M4 9.5a2.3 2.3 0 0 0 4.6 0 2.3 2.3 0 0 0 4.6 0 2.3 2.3 0 0 0 4.6 0" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="8.2" r="3.6" stroke={stroke} strokeWidth="1.7" fill={fill === "none" ? "none" : "#ffe9bf"} />
          <path d="M4.8 20c.7-3.6 3.6-5.6 7.2-5.6s6.5 2 7.2 5.6" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { cash, ready } = useCashPoten();

  return (
    <div className="relative flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2" aria-label="캐시포텐 홈">
            <span className="coin-shine flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-black text-[#7a4a00]">
              C
            </span>
            <span className="text-[17px] font-extrabold tracking-tight">캐시포텐</span>
            <span className="rounded-full bg-ink/5 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-sub">
              DEMO
            </span>
          </Link>
          <Link
            href="/me"
            className="tap flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1.5 text-[14px] font-bold text-[#8a5100]"
            aria-label={`보유 캐시 ${formatNumber(cash)}`}
          >
            <span aria-hidden className="text-[13px]">🪙</span>
            <span className="cash-number">{ready ? formatNumber(cash) : "0"}</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 pt-3">{children}</main>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[480px] border-t border-line bg-white/95 backdrop-blur-md">
        <ul className="grid grid-cols-4">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex flex-col items-center gap-0.5 pb-2 pt-2.5 text-[11px] font-semibold ${
                    active ? "text-ink" : "text-[#9aa0ac]"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className={active ? "relative" : ""}>
                    {active && (
                      <span className="absolute -inset-2 -z-10 rounded-full bg-gold-soft" aria-hidden />
                    )}
                    <NavIcon name={item.icon} active={active} />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
