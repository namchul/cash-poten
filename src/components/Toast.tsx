"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ToastKind = "ok" | "warn" | "coin";

type ToastItem = {
  id: number;
  text: string;
  kind: ToastKind;
};

type ShowToast = (text: string, kind?: ToastKind) => void;

const ToastContext = createContext<ShowToast>(() => {});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const show = useCallback<ShowToast>((text, kind = "ok") => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev.slice(-2), { id, text, kind }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }, 2200);
  }, []);

  const value = useMemo(() => show, [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-[92px] z-50 mx-auto flex w-full max-w-[480px] flex-col items-center gap-2 px-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`animate-toast flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold shadow-pop ${
              item.kind === "warn"
                ? "bg-ink/90 text-white"
                : item.kind === "coin"
                  ? "bg-gold text-ink"
                  : "bg-ink/90 text-white"
            }`}
          >
            <span aria-hidden>{item.kind === "warn" ? "🙏" : item.kind === "coin" ? "🪙" : "✅"}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ShowToast {
  return useContext(ToastContext);
}
