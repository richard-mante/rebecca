"use client";

import { useEffect, useRef, useState } from "react";

export function AdminOfflineNotice() {
  const [offline, setOffline] = useState(false);
  const wasOffline = useRef(false);

  useEffect(() => {
    const syncStatus = () => {
      const isOffline = !navigator.onLine;
      setOffline(isOffline);
      wasOffline.current = isOffline;
    };

    const handleOnline = () => {
      const shouldReload = wasOffline.current;
      setOffline(false);
      wasOffline.current = false;
      if (shouldReload) window.location.reload();
    };

    const handleOffline = () => {
      wasOffline.current = true;
      setOffline(true);
    };

    syncStatus();
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#f2f4ee] px-6 py-10 text-[#203a2b]" role="status" aria-live="polite">
      <div className="w-full max-w-sm text-center">
        <div className="font-serif text-3xl tracking-[-0.06em]">Rebecca<span className="text-[#829a7b]">.</span></div>
        <div className="mx-auto mt-9 grid h-16 w-16 place-items-center rounded-2xl bg-[#e0e8dc] text-3xl text-[#496b4e]" aria-hidden="true">⌁</div>
        <h2 className="mt-6 font-serif text-3xl tracking-[-0.04em]">You&apos;re offline</h2>
        <p className="mt-3 text-sm leading-7 text-[#77847a]">Connect to the internet to access your seller workspace. Your sign-in session will be available when you reconnect.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-7 rounded-full bg-[#203a2b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2d4c38]">Try again</button>
      </div>
    </div>
  );
}
