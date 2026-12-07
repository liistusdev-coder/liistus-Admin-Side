import { create } from 'zustand';
import type { StoreApi, StateCreator } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware';

type SetState<T> = StoreApi<T>['setState'];
type GetState<T> = StoreApi<T>['getState'];

interface StoreConfig<T> {
  name: string;
  initialState: T;
  actions: (
    set: SetState<T & { reset: () => void }>,
    get: GetState<T & { reset: () => void }>
  ) => Record<string, unknown>;
  persist?: boolean;
  persistFields?: (keyof T)[];
}

export function createStore<T extends object>({
  name,
  initialState,
  actions,
  persist: shouldPersist = false,
  persistFields,
}: StoreConfig<T>) {
  const store: StateCreator<T & { reset: () => void }> = (set, get) => ({
    ...initialState,
    ...actions(set, get),
    reset: () => set(initialState, false),
  });

  if (shouldPersist) {
    return create(
      devtools(
        persist(store, {
          name: `${name}-storage`,
          storage: createJSONStorage(() => localStorage),
          // Spread conditionally: an explicit `partialize: undefined` replaces
          // zustand's default and makes every storage write throw.
          ...(persistFields && {
            partialize: (state: T & { reset: () => void }) =>
              Object.fromEntries(
                persistFields.map((key) => [key, state[key]])
              ) as Partial<T & { reset: () => void }>,
          }),
        }),
        { name, enabled: import.meta.env.DEV }
      )
    );
  }

  return create(devtools(store, { name, enabled: import.meta.env.DEV }));
}
