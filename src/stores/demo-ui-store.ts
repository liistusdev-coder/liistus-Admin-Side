import { create } from "zustand";

type DemoStateMode = boolean | undefined;

type DemoUiStore = {
  emptyStateMode: DemoStateMode;
  cycleEmptyStateMode: () => void;
  setEmptyStateMode: (value: DemoStateMode) => void;
};

export const useDemoUiStore = create<DemoUiStore>((set) => ({
  emptyStateMode: undefined,
  cycleEmptyStateMode: () =>
    set((state) => ({
      emptyStateMode:
        state.emptyStateMode === undefined
          ? true
          : state.emptyStateMode === true
          ? false
          : undefined,
    })),
  setEmptyStateMode: (value) => set({ emptyStateMode: value }),
}));