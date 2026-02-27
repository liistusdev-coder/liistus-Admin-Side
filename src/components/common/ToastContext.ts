import { createContext } from 'react';
import type { ToastType } from './Toast';

export interface ToastOptions {
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

export interface ToastContextType {
  showToast: (options: ToastOptions) => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);
