/**
 * Coherent button system:
 * - primary: sun-gold fill + ink-navy label (WCAG AA 7.77:1)
 * - secondary: sea-blue fill + white label
 * - outline: white surface + hairline border + ink-navy label
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-sun-gold text-ink-navy border border-transparent hover:bg-sun-gold-hover [--sweep-color:rgba(15,42,67,0.08)]',
    secondary:
      'bg-sea-blue text-white border border-transparent hover:bg-sea-blue-ink [--sweep-color:rgba(15,42,67,0.16)]',
    outline:
      'bg-white text-ink-navy border border-hairline hover:bg-mist hover:border-sea-blue/30 [--sweep-color:rgba(43,121,186,0.06)]',
    ghost:
      'bg-transparent text-ink-navy border border-transparent hover:bg-sea-blue-tint/60',
  };

  const sizes = {
    sm: 'min-h-[36px] px-4 py-2 text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
    lg: 'min-h-[48px] px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      className={`btn-sweep inline-flex items-center justify-center gap-2 rounded-[8px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-blue focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
