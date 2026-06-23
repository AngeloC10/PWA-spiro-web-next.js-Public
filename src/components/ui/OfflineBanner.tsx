'use client';

import { useNetworkStore } from '@/store/networkStore';

/**
 * Fixed top banner shown only when isOnline is false.
 * Rendered inside the dashboard layout, above the main content area.
 */
export default function OfflineBanner() {
  const isOnline = useNetworkStore((s) => s.isOnline);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="
        fixed top-0 inset-x-0 z-50
        flex items-center justify-center gap-2
        bg-amber-500/90 backdrop-blur-sm
        text-amber-950 text-sm font-semibold
        py-2 px-4
        shadow-md
        animate-fade-in
      "
    >
      <span aria-hidden="true">📡</span>
      Sin conexión — mostrando la última información guardada
    </div>
  );
}
