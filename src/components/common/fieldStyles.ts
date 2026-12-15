export const fieldLabelClass = 'mb-2 block text-sm font-medium text-[#344054]';

export type FieldSize = 'md' | 'sm';

const sizeClass: Record<FieldSize, string> = {
  md: 'h-12 px-4 text-sm rounded-[14px]',
  sm: 'h-10 px-3 text-sm rounded-xl',
};

export const fieldTriggerClass = ({
  size = 'md',
  open = false,
  error = false,
  disabled = false,
}: {
  size?: FieldSize;
  open?: boolean;
  error?: boolean;
  disabled?: boolean;
}) =>
  [
    'w-full flex items-center gap-2.5 border bg-white text-left outline-none transition-[border-color,box-shadow] duration-150',
    sizeClass[size],
    disabled
      ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
      : 'cursor-pointer hover:border-[#98A2B3]',
    error
      ? 'border-error-400 focus-visible:ring-4 focus-visible:ring-error-50'
      : open
        ? 'border-[#BDB4FE] ring-4 ring-primary-75'
        : 'border-[#D0D5DD] focus-visible:border-[#BDB4FE] focus-visible:ring-4 focus-visible:ring-primary-75',
  ].join(' ');

export const floatingPanelClass =
  'z-[200] flex flex-col overflow-hidden rounded-2xl border border-[#EAECF0] bg-white shadow-[0_16px_40px_-12px_rgba(16,24,40,0.18),0_4px_8px_-4px_rgba(16,24,40,0.06)] dropdown-slide-down';

export const fieldErrorClass = 'mt-1.5 text-xs text-error-400';
