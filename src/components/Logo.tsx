// Brand lockup: Neural Defend's logo (from the brief Neural Defend shared for
// The Next Bet), a divider, then the product name "NeuroCall for BPO".
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      <img src={`${import.meta.env.BASE_URL}media/neural-defend-logo.png`} alt="Neural Defend" width={647} height={236} className="h-7 w-auto shrink-0 sm:h-8" />
      <span aria-hidden className="h-7 w-px shrink-0 bg-deep/20" />
      <span className="truncate font-display text-[15px] font-extrabold uppercase leading-none tracking-tight text-deep sm:text-lg">
        NeuroCall<span className="ml-1.5 text-[10px] font-medium tracking-widest text-fg-2 sm:text-xs">for BPO</span>
      </span>
    </span>
  );
}
