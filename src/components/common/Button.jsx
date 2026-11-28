/**
 * Button — standard Tailwind CSS button component.
 * Strictly uses the SkillPath brand palette.
 *
 * @param {Object} props
 * @param {'primary'|'secondary'|'outline'|'ghost'|'danger'|'success'} [props.variant='primary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.fullWidth=false]
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode} [props.icon]
 * @param {React.ReactNode} [props.iconRight]
 * @param {string} [props.className]
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
  iconRight,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.99] focus:outline-none select-none';

  const variants = {
    primary:
      'bg-brand-blue text-brand-white hover:bg-brand-navy active:bg-brand-black shadow-sm focus:ring-2 focus:ring-brand-blue/30',
    secondary:
      'bg-brand-navy text-brand-white hover:bg-brand-black active:bg-brand-black shadow-sm focus:ring-2 focus:ring-brand-navy/30',
    outline:
      'border border-brand-navy/25 bg-brand-white text-brand-navy hover:bg-brand-gray hover:text-brand-black hover:border-brand-navy/50 active:bg-brand-gray shadow-xs focus:ring-2 focus:ring-brand-blue/25',
    ghost:
      'bg-transparent text-brand-navy/80 hover:bg-brand-gray hover:text-brand-black active:bg-brand-gray focus:ring-2 focus:ring-brand-navy/20',
    danger:
      'bg-brand-black text-brand-white hover:bg-brand-navy active:bg-brand-black shadow-sm focus:ring-2 focus:ring-brand-black/30',
    success:
      'bg-brand-teal text-brand-black font-semibold hover:bg-brand-teal/85 active:bg-brand-teal/75 shadow-sm focus:ring-2 focus:ring-brand-teal/40',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
    md: 'text-sm px-4 py-2 gap-2 rounded-lg',
    lg: 'text-base px-5 py-2.5 gap-2.5 rounded-xl font-semibold',
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
}
