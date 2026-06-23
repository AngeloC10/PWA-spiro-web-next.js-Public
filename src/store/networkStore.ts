import { create } from 'zustand';

interface NetworkState {
  isOnline: boolean;
  setOnline: (online: boolean) => void;
}

export const useNetworkStore = create<NetworkState>((set) => ({
  // Default to true to avoid a flash of "offline" banner on first render.
  // The NetworkWatcher component will sync the real value on mount.
  isOnline: true,
  setOnline: (online) => set({ isOnline: online }),
}));
