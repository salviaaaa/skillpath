/**
 * Card — clean Tailwind CSS container component.
 * Strictly uses the SkillPath brand palette.
 *
 * @param {Object} props
 * @param {boolean} [props.hoverable=false]
 * @param {boolean} [props.padded=true]
 * @param {string} [props.className]
 */
export default function Card({
  children,
  hoverable = false,
  padded = true,
  className = '',
  ...props
}) {
  return (
    <div
      className={`
        bg-brand-white rounded-xl border border-brand-navy/15 shadow-sm
        ${hoverable ? 'hover:border-brand-blue/45 hover:shadow-md transition-all duration-150' : ''}
        ${padded ? 'p-5 sm:p-6' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
