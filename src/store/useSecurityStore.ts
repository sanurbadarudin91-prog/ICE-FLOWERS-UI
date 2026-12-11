import { create } from 'zustand';

interface SecurityState {
  isLocked: boolean;
  activeTarget: string | null;
  toggleLock: () => void;
  setTarget: (target: string | null) => void;
}

export const useSecurityStore = create<SecurityState>((set) => ({
  isLocked: true, // Default terkunci
  activeTarget: null,
  toggleLock: () => set((state) => ({ isLocked: !state.isLocked })),
  setTarget: (target) => set({ activeTarget: target }),
}));
