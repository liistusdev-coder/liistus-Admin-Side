import React, { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';
import { tv } from 'tailwind-variants';

const inputWrapper = tv({
  base: 'flex items-center gap-2 px-3 py-2.5 bg-white border rounded-[12px] transition-all duration-200 focus-within:ring-primary-100',
  variants: {
    error: {
      true: 'border-error-500 focus-within:ring-error-50',
      false: 'border-gray-200 focus-within:border-primary-300',
    },
    disabled: {
      true: 'bg-gray-50 cursor-not-allowed opacity-75',
    },
  },
  defaultVariants: {
    error: false,
  },
});

const inputClass = tv({
  base: 'w-full bg-transparent border-none outline-none text-paragraph-md text-gray-900 placeholder:text-gray-400 placeholder:text-paragraph-sm autofill:bg-transparent',
});

const labelClass = tv({
  base: 'block text-[10px] md:text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5',
});

const errorText = tv({
  base: 'text-paragraph-xs text-error-500 mt-1',
});

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: LucideIcon | string;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      type,
      className,
      containerClassName,
      required,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const renderLeftIcon = () => {
      if (!leftIcon) return null;
      if (typeof leftIcon === 'string') {
        return (
          <img
            src={leftIcon}
            alt=""
            className="w-5 h-5 object-contain shrink-0"
          />
        );
      }
      const Icon = leftIcon;
      return <Icon className="w-5 h-5 text-gray-400 shrink-0" />;
    };

    return (
      <div className={containerClassName}>
        {label && (
          <label className={labelClass()}>
            {label}{' '}
            {required && <span className="text-error-500 ml-0.5">*</span>}
          </label>
        )}
        <div
          className={inputWrapper({ error: !!error, disabled: props.disabled })}
        >
          {renderLeftIcon()}

          <input
            {...props}
            ref={ref}
            type={inputType}
            className={inputClass({ className })}
          />

          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 hover:bg-gray-50 rounded-lg transition-colors text-gray-400"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          ) : (
            rightIcon && <div className="shrink-0">{rightIcon}</div>
          )}
        </div>
        {error && <p className={errorText()}>{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
