import { tv, type VariantProps } from 'tailwind-variants';
import React from 'react';
import { twMerge } from 'tailwind-merge';

const button = tv({
  base: 'inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
  variants: {
    color: {
      primary: 'bg-primary-300 text-[#ffffff] border border-primary-500',
      secondary: 'bg-gray-400 text-[#ffffff] border border-gray-500',
      tertiary: 'bg-white border border-gray-200 text-gray-700',
    },
    variant: {
      solid: '',
    },
    size: {
      sm: 'h-[36px] px-[14px] py-[8px] text-paragraph-sm font-bold',
      md: 'h-[40px] px-[16px] py-[10px] text-paragraph-md font-bold',
      lg: 'h-[44px] px-[18px] py-[10px] text-paragraph-md font-bold',
      xl: 'h-[48px] px-[20px] py-[12px] text-paragraph-md font-bold',
      '2xl': 'h-[60px] px-[28px] py-[16px] text-paragraph-lg font-bold',
    },
    fullWidth: {
      true: 'w-full',
    },
  },
  compoundVariants: [],
  defaultVariants: {
    color: 'primary',
    size: 'md',
  },
});

type ButtonVariants = VariantProps<typeof button>;

export interface ButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    ButtonVariants {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      color,
      size,
      fullWidth,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={twMerge(button({ color, size, fullWidth }), className)}
        {...props}
      >
        {leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
