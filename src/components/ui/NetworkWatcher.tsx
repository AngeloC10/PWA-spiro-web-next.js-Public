'use client';

import { useEffect } from 'react';
import { useNetworkStore } from '@/store/networkStore';

/**
 * Invisible component mounted once in the dashboard layout.
 * Subscribes to window online/offline events and syncs them
 * into the Zustand networkStore.
 */
export default function NetworkWatcher() {
  const setOnline = useNetworkStore((s) => s.setOnline);

  useEffect(() => {
    // Sync the real value immediately on mount (navigator.onLine may differ
    // from the store's initial `true` default when the tab loads offline).
    setOnline(navigator.onLine);

    const handleOnline  = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online',  handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online',  handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnline]);

  return null;
}
