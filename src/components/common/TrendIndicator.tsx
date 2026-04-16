import React from "react";

type TrendIndicatorProps = {
  value: string | number;
  isNegative?: boolean;
  size?: 13 | 14 | 16;
  className?: string;
};

export const TrendIndicator: React.FC<TrendIndicatorProps> = ({
  value,
  isNegative = false,
  size = 14,
  className = "",
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold ${
        isNegative ? "text-[#F04438]" : "text-emerald-600"
      } ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isNegative ? (
          <>
            <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
            <polyline points="17 18 23 18 23 12" />
          </>
        ) : (
          <>
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </>
        )}
      </svg>

      <span>{value}</span>
    </span>
  );
};