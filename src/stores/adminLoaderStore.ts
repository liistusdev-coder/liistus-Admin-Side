import { createStore } from './setup';

interface LoaderState {
  isLoading: boolean;
  message?: string;
}

interface LoaderActions {
  showLoader: (message?: string) => void;
  hideLoader: () => void;
  setMessage: (message: string) => void;
}

export const adminLoaderState = createStore<LoaderState>({
  name: 'loader',
  initialState: {
    isLoading: false,
    message: undefined,
  },
  actions: (set) => ({
    showLoader: (message?: string) => set({ isLoading: true, message }),
    hideLoader: () => set({ isLoading: false, message: undefined }),
    setMessage: (message: string) => set({ message }),
  }),
}) as unknown as () => LoaderState & LoaderActions & { reset: () => void };