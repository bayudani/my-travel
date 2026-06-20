export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-gold/30 hidden sm:block" />
      <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
        {children}
      </p>
      <span className="h-px flex-1 bg-gradient-to-r from-gold/30 via-gold/50 to-transparent hidden sm:block" />
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mt-3 font-display text-4xl leading-tight text-navy md:text-5xl">
        {children}
      </h2>
      <div className="mt-4 h-0.5 w-20 rounded-full bg-gradient-to-r from-gold to-gold/30" />
    </div>
  );
}
