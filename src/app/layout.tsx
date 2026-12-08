import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { CashPotenProvider } from "@/lib/store";
import { ToastProvider } from "@/components/Toast";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const siteUrl = "https://cash-poten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "캐시포텐 | 걷고, 열고, 모으는 리워드",
  description:
    "만보기 걸음 적립, 흔들리는 보물상자, 출석체크·퀴즈·룰렛 미션으로 캐시를 모아 기프티콘으로 교환하는 모바일 리워드 앱 캐시포텐.",
  applicationName: "캐시포텐",
  manifest: "/manifest.webmanifest",
  keywords: ["캐시포텐", "만보기", "리워드", "기프티콘", "캐시워크", "걸음 적립", "PWA"],
  appleWebApp: {
    capable: true,
    title: "캐시포텐",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "캐시포텐 | 걷고, 열고, 모으는 리워드",
    description:
      "걸음수와 보물상자, 출석·퀴즈·룰렛 미션으로 캐시를 모아 기프티콘으로 바꿔 보세요.",
    url: siteUrl,
    siteName: "캐시포텐",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/icons/og.png",
        width: 1200,
        height: 630,
        alt: "캐시포텐 - 걷고, 열고, 모으는 리워드",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "캐시포텐 | 걷고, 열고, 모으는 리워드",
    description: "걸음 적립 + 보물상자 + 데일리 미션으로 캐시 모으기",
    images: ["/icons/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffb020",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto min-h-dvh w-full max-w-[480px] bg-white shadow-[0_0_60px_rgba(26,29,36,0.08)]">
          <CashPotenProvider>
            <ToastProvider>
              <AppShell>{children}</AppShell>
            </ToastProvider>
          </CashPotenProvider>
        </div>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
