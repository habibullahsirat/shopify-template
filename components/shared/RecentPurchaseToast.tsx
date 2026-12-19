"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function RecentPurchaseToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 8000);
    const hideTimer = window.setTimeout(() => setVisible(false), 15000);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside
      role="status"
      className="recent-purchase-in fixed bottom-5 left-5 z-[70] flex w-[min(380px,calc(100vw-40px))] items-center gap-3 border border-[#e8e8e8] bg-white p-3 shadow-[0_8px_28px_rgba(0,0,0,0.16)] sm:bottom-6 sm:left-7 sm:gap-4 sm:p-4"
    >
      <Link
        href="/products?view=sunglasses"
        aria-label="View sunglasses"
        className="relative h-12 w-12 shrink-0 overflow-hidden"
      >
        <Image
          src="/top-trending/blue-glasses.jpg"
          alt=""
          fill
          sizes="48px"
          className="object-contain"
        />
      </Link>
      <div className="min-w-0 flex-1 text-[11px] leading-5 text-[#222]">
        <p>
          <strong className="font-semibold">Sofia</strong> recently bought
        </p>
        <p className="truncate font-semibold">Duis aute irure dolor in</p>
        <p className="text-[#777]">in Berlin · 25 minutes ago</p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss recent purchase notification"
        className="absolute right-2 top-2 grid h-6 w-6 place-items-center text-xl leading-none text-[#333] hover:text-[#e95721]"
      >
        ×
      </button>
    </aside>
  );
}
