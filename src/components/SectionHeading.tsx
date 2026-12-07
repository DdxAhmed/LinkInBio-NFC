interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-4 flex flex-col gap-1">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-indigo-400 to-violet-400 shadow-[0_0_8px_rgba(129,140,248,0.7)]"
        />
        <h2
          id={id}
          className="font-display text-sm font-semibold tracking-[0.06em] text-[#F5F5F5] uppercase"
        >
          {title}
        </h2>
        <div
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-white/[0.09] to-transparent"
        />
      </div>
      {subtitle && (
        <p className="pl-4.5 text-xs leading-relaxed text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
