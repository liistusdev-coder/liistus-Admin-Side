import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search } from 'lucide-react';
import { useAnchoredPanel } from './useAnchoredPanel';
import {
  fieldErrorClass,
  fieldLabelClass,
  fieldTriggerClass,
  floatingPanelClass,
  type FieldSize,
} from './fieldStyles';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
  icon?: React.ReactNode;
}

export interface SelectProps {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  options?: readonly string[] | readonly SelectOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  leftAdornment?: React.ReactNode;
  searchable?: boolean;
  maxHeight?: number;
  containerClassName?: string;
  className?: string;
  size?: FieldSize;
  icon?: React.ReactNode;
  menuMinWidth?: number;
  'aria-label'?: string;
}

const toOptions = (
  options?: readonly string[] | readonly SelectOption[]
): SelectOption[] => {
  if (!options) return [];
  return options.map((opt) =>
    typeof opt === 'string' ? { label: opt, value: opt } : opt
  );
};

export const Select: React.FC<SelectProps> = ({
  label,
  value = '',
  onChange,
  options,
  placeholder = 'Select an option',
  error,
  disabled = false,
  required = false,
  name,
  leftAdornment,
  searchable,
  maxHeight = 288,
  containerClassName,
  className,
  size = 'md',
  icon,
  menuMinWidth,
  'aria-label': ariaLabel,
}) => {
  const opts = useMemo(() => toOptions(options), [options]);
  const isSearchable = searchable ?? opts.length > 10;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ buffer: '', timer: 0 });

  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const labelId = `${baseId}-label`;

  const selected = opts.find((o) => o.value === value) ?? null;

  const visible = useMemo(() => {
    if (!isSearchable || !query.trim()) return opts;
    const q = query.trim().toLowerCase();
    return opts.filter((o) => o.label.toLowerCase().includes(q));
  }, [opts, query, isSearchable]);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
    if (refocus) triggerRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = useCallback(() => close(false), [close]);

  const { triggerRef, panelRef, position } = useAnchoredPanel({
    open,
    onDismiss: dismiss,
    desiredHeight: Math.min(
      maxHeight,
      opts.length * 44 + (isSearchable ? 61 : 0) + 12
    ),
    maxHeight,
    minWidth: menuMinWidth,
  });

  const openPanel = useCallback(() => {
    if (disabled) return;
    setOpen(true);
    const current = opts.findIndex((o) => o.value === value && !o.disabled);
    setActiveIndex(current >= 0 ? current : opts.findIndex((o) => !o.disabled));
  }, [disabled, opts, value]);

  useEffect(() => {
    if (open && isSearchable) searchRef.current?.focus();
  }, [open, isSearchable]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const list = listRef.current;
    const node = list?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`
    );
    node?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const commit = (option: SelectOption) => {
    if (option.disabled) return;
    onChange?.(option.value);
    close();
  };

  const step = (from: number, delta: number): number => {
    if (visible.length === 0) return -1;
    let i = from;
    for (let n = 0; n < visible.length; n += 1) {
      i = (i + delta + visible.length) % visible.length;
      if (!visible[i].disabled) return i;
    }
    return -1;
  };

  const runTypeahead = (char: string) => {
    window.clearTimeout(typeahead.current.timer);
    typeahead.current.buffer += char.toLowerCase();
    typeahead.current.timer = window.setTimeout(() => {
      typeahead.current.buffer = '';
    }, 600);

    const match = opts.findIndex(
      (o) =>
        !o.disabled && o.label.toLowerCase().startsWith(typeahead.current.buffer)
    );
    if (match < 0) return;
    if (open) setActiveIndex(match);
    else onChange?.(opts[match].value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        e.preventDefault();
        if (!open) {
          openPanel();
          return;
        }
        setActiveIndex((i) => step(i, e.key === 'ArrowDown' ? 1 : -1));
        return;
      }
      case 'Home':
      case 'End': {
        if (!open) return;
        e.preventDefault();
        setActiveIndex(e.key === 'Home' ? step(-1, 1) : step(0, -1));
        return;
      }
      case 'Enter': {
        e.preventDefault();
        if (!open) {
          openPanel();
          return;
        }
        if (visible[activeIndex]) commit(visible[activeIndex]);
        return;
      }
      case ' ': {
        if (open && isSearchable) return;
        e.preventDefault();
        if (open) {
          if (visible[activeIndex]) commit(visible[activeIndex]);
        } else {
          openPanel();
        }
        return;
      }
      case 'Escape': {
        if (!open) return;
        e.preventDefault();
        close();
        return;
      }
      case 'Tab': {
        if (open) close(false);
        return;
      }
      default: {
        if (isSearchable && open) return;
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
          runTypeahead(e.key);
        }
      }
    }
  };

  const triggerClasses = [
    fieldTriggerClass({ size, open, error: !!error, disabled }),
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const panel = open && position && (
    <div
      ref={panelRef}
      style={{
        position: 'fixed',
        top: position.top,
        bottom: position.bottom,
        left: position.left,
        width: position.width,
        maxHeight: position.maxHeight,
      }}
      className={floatingPanelClass}
    >
      {isSearchable && (
        <div className="border-b border-gray-100 p-2">
          <div className="flex h-11 items-center gap-2 rounded-lg bg-gray-50 px-3 focus-within:ring-2 focus-within:ring-primary-75 sm:h-10">
            <Search className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search…"
              aria-label="Filter options"
              className="w-full border-none bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </div>
        </div>
      )}

      <ul
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-labelledby={label ? labelId : undefined}
        className="flex-1 space-y-0.5 overflow-y-auto overscroll-contain p-1.5"
      >
        {visible.length === 0 && (
          <li className="px-3 py-6 text-center text-sm text-gray-400">
            No matches for "{query}"
          </li>
        )}

        {visible.map((opt, index) => {
          const isSelected = opt.value === value;
          const isActive = index === activeIndex;
          return (
            <li key={opt.value} role="none">
              <button
                type="button"
                role="option"
                id={`${baseId}-opt-${index}`}
                data-index={index}
                aria-selected={isSelected}
                disabled={opt.disabled}
                onClick={() => commit(opt)}
                onMouseEnter={() => setActiveIndex(index)}
                className={[
                  'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors sm:py-2.5',
                  opt.disabled
                    ? 'cursor-not-allowed text-gray-300'
                    : isSelected
                      ? 'cursor-pointer bg-primary-50 font-medium text-primary-400'
                      : isActive
                        ? 'cursor-pointer bg-gray-50 text-gray-900'
                        : 'cursor-pointer text-gray-700',
                ].join(' ')}
              >
                {opt.icon && <span className="flex shrink-0">{opt.icon}</span>}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{opt.label}</span>
                  {opt.description && (
                    <span className="block truncate text-xs text-gray-500">
                      {opt.description}
                    </span>
                  )}
                </span>
                {isSelected && (
                  <Check
                    className="h-4 w-4 shrink-0 text-primary-400"
                    strokeWidth={2.5}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className={containerClassName}>
      {label && (
        <label id={labelId} className={fieldLabelClass}>
          {label} {required && <span className="ml-0.5 text-error-500">*</span>}
        </label>
      )}

      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={
          open && activeIndex >= 0 ? `${baseId}-opt-${activeIndex}` : undefined
        }
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? ariaLabel : undefined}
        aria-required={required || undefined}
        aria-invalid={!!error || undefined}
        disabled={disabled}
        onClick={() => (open ? close() : openPanel())}
        onKeyDown={handleKeyDown}
        className={triggerClasses}
      >
        {(icon ?? leftAdornment ?? selected?.icon) && (
          <span className="flex shrink-0">
            {icon ?? leftAdornment ?? selected?.icon}
          </span>
        )}
        <span
          className={[
            'flex-1 truncate',
            selected ? 'text-[#101828]' : 'text-[#667085]',
          ].join(' ')}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={[
            'h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200',
            open ? 'rotate-180' : '',
          ].join(' ')}
        />
      </button>

      {name && <input type="hidden" name={name} value={value} />}

      {error && <p className={fieldErrorClass}>{error}</p>}

      {panel && createPortal(panel, document.body)}
    </div>
  );
};

export default Select;
