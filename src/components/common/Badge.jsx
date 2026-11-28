/**
 * Badge — standard Tailwind status/level pill indicator.
 * Strictly uses the SkillPath brand palette.
 *
 * @param {Object} props
 * @param {'default'|'primary'|'secondary'|'success'|'warning'|'danger'|'info'|'beginner'|'intermediate'|'advanced'} [props.variant='default']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.dot=false]
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}) {
  const variants = {
    default: 'bg-brand-gray text-brand-navy border-brand-navy/15',
    primary: 'bg-brand-blue/12 text-brand-navy border-brand-blue/30',
    secondary: 'bg-brand-navy text-brand-white border-brand-navy',
    success: 'bg-brand-teal/15 text-brand-navy border-brand-teal/45',
    warning: 'bg-brand-gray text-brand-black border-brand-black/25',
    danger: 'bg-brand-black text-brand-white border-brand-black',
    info: 'bg-brand-blue/10 text-brand-blue border-brand-blue/30',
    beginner: 'bg-brand-gray text-brand-navy border-brand-navy/25',
    intermediate: 'bg-brand-blue/12 text-brand-blue border-brand-blue/35',
    advanced: 'bg-brand-teal/20 text-brand-navy border-brand-teal/50',
  };

  const dotColors = {
    default: 'bg-brand-navy/50',
    primary: 'bg-brand-blue',
    secondary: 'bg-brand-white',
    success: 'bg-brand-teal',
    warning: 'bg-brand-black',
    danger: 'bg-brand-white',
    info: 'bg-brand-blue',
    beginner: 'bg-brand-navy',
    intermediate: 'bg-brand-blue',
    advanced: 'bg-brand-teal',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1 gap-1.5 font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border whitespace-nowrap ${variants[variant] || variants.default} ${sizes[size]} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dotColors[variant] || dotColors.default}`}
        />
      )}
      <span>{children}</span>
    </span>
  );
}
