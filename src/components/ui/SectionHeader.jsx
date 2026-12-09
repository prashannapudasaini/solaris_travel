/**
 * Consistent section heading block with optional script kicker (used sparingly) and right-side action.
 */
export default function SectionHeader({
  id,
  kicker,
  title,
  subtitle,
  action,
  useScriptKicker = false,
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6 lg:mb-8">
      <div className="max-w-2xl">
        {kicker && (
          <p
            className={
              useScriptKicker
                ? 'font-script text-xl text-sea-blue-ink mb-1'
                : 'text-sm font-medium text-sea-blue-ink mb-1.5'
            }
          >
            {kicker}
          </p>
        )}
        <h2
          id={id}
          className="text-2xl sm:text-3xl lg:text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-navy"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-base text-ink-secondary leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
