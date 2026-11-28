import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Input — standard Tailwind CSS form input component.
 * Strictly uses the SkillPath brand palette.
 *
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} [props.error]
 * @param {string} [props.helperText]
 * @param {string} [props.type='text']
 * @param {React.ReactNode} [props.icon]
 * @param {React.ReactNode} [props.action]
 */
const Input = forwardRef(function Input(
  { label, error, helperText, type = 'text', icon, action, className = '', id, ...props },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const isPassword = type === 'password';
  const effectiveType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-brand-navy"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/45 pointer-events-none shrink-0 flex items-center">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          type={effectiveType}
          className={`
            w-full rounded-lg border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black
            placeholder:text-brand-navy/40 shadow-xs
            transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue
            ${icon ? 'pl-9.5' : ''}
            ${isPassword || action ? 'pr-9.5' : ''}
            ${error
              ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500 text-brand-black'
              : 'border-brand-navy/20 hover:border-brand-navy/40'
            }
            ${className}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-brand-navy/45 hover:text-brand-navy transition-colors cursor-pointer"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        {!isPassword && action && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {action}
          </span>
        )}
      </div>
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-600 font-semibold animate-fade-in" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${inputId}-helper`} className="text-xs text-brand-navy/65">
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;
