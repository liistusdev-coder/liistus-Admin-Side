import React, { useEffect, useState } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onClose?: () => void;
  position?:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';
}

const toastStyles = {
  success: {
    container: 'bg-white/95 backdrop-blur-xl border border-success-200/50',
    iconBg: 'bg-success-100',
    icon: 'text-success-600',
    title: 'text-black',
    message: 'text-gray-600',
    progress: 'bg-success-500',
  },
  error: {
    container: 'bg-white/95 backdrop-blur-xl border border-error-200/50',
    iconBg: 'bg-error-100',
    icon: 'text-error-600',
    title: 'text-black',
    message: 'text-gray-600',
    progress: 'bg-error-500',
  },
  warning: {
    container: 'bg-white/95 backdrop-blur-xl border border-warning-200/50',
    iconBg: 'bg-warning-100',
    icon: 'text-warning-600',
    title: 'text-black',
    message: 'text-gray-600',
    progress: 'bg-warning-500',
  },
  info: {
    container: 'bg-white/95 backdrop-blur-xl border border-primary-200/50',
    iconBg: 'bg-primary-100',
    icon: 'text-primary-600',
    title: 'text-black',
    message: 'text-gray-600',
    progress: 'bg-primary-500',
  },
};

const icons = {
  success: (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ),
  error: (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  ),
  warning: (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
      />
    </svg>
  ),
  info: (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
      />
    </svg>
  ),
};

export const Toast: React.FC<ToastProps> = ({
  type,
  title,
  message,
  duration = 5000,
  onClose,
  position = 'top-right',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);

  const handleClose = React.useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      // Smooth progress bar animation using requestAnimationFrame
      const startTime = Date.now();
      let animationFrame: number;

      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
        setProgress(remaining);

        if (remaining > 0) {
          animationFrame = requestAnimationFrame(updateProgress);
        }
      };

      animationFrame = requestAnimationFrame(updateProgress);

      return () => {
        clearTimeout(timer);
        cancelAnimationFrame(animationFrame);
      };
    }
  }, [duration, handleClose]);

  if (!isVisible) return null;

  const style = toastStyles[type];

  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
  };

  return (
    <div
      className={`fixed ${positionClasses[position]} z-50 w-full max-w-sm transition-all duration-300 ease-out ${
        isExiting
          ? 'opacity-0 scale-95 translate-y-2'
          : 'opacity-100 scale-100 translate-y-0'
      }`}
      role="alert"
    >
      <div className={`${style.container} rounded-xl overflow-hidden`}>
        <div className="flex items-start gap-4 p-4">
          <div
            className={`${style.iconBg} ${style.icon} shrink-0 rounded-lg p-2`}
          >
            {icons[type]}
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h3 className={`${style.title} font-semibold text-paragraph-md`}>
              {title}
            </h3>
            {message && (
              <p className={`${style.message} text-paragraph-sm mt-1`}>
                {message}
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100 p-1.5 -mr-1"
            aria-label="Close"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {duration > 0 && (
          <div className="h-1 bg-gray-100">
            <div
              className={`h-full ${style.progress}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// Toast Container for managing multiple toasts
interface ToastContainerProps {
  children: React.ReactNode;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ children }) => {
  return <>{children}</>;
};
