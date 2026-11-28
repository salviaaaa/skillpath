/**
 * LoadingSpinner — standard Tailwind animated loading spinner.
 * Strictly uses the SkillPath brand palette.
 *
 * @param {Object} props
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {string} [props.text]
 * @param {string} [props.className]
 */
export default function LoadingSpinner({ size = 'md', text, className = '' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-10 w-10 border-3',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-3 p-4 ${className}`}>
      <div
        className={`${sizes[size] || sizes.md} rounded-full border-brand-navy/15 border-t-brand-blue animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {text && (
        <p className="text-sm text-brand-navy/70 font-medium">
          {text}
        </p>
      )}
    </div>
  );
}
