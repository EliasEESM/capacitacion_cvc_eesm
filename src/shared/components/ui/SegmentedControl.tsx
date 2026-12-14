import { cx } from '../../lib/cx';
import { handleRovingKeyDown } from '../../lib/rovingFocus';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cx('cv-segmented', className)}
      onKeyDown={(event) =>
        handleRovingKeyDown(
          event,
          options,
          Math.max(0, options.findIndex((opt) => opt.value === value)),
          (opt) => onChange(opt.value),
        )
      }
    >
      <span className="cv-segmented-drop" aria-hidden="true" />
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="cv-segmented-item"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
