type Props = { label?: string; height?: number; sticky?: "top" | "bottom" };

export function AdSlot({ label = "Advertisement", height = 90, sticky }: Props) {
  const stickyClass =
    sticky === "bottom"
      ? "fixed bottom-0 left-0 right-0 z-40 border-t-2"
      : sticky === "top"
        ? "sticky top-0 z-40 border-b-2"
        : "";
  return (
    <div className={`${stickyClass} bg-[oklch(0.92_0.03_85)] border-[var(--color-ink)]`}>
      <div
        className="mx-auto flex max-w-3xl items-center justify-center text-xs uppercase tracking-widest text-[var(--color-muted-foreground)]"
        style={{ minHeight: height }}
      >
        <span className="opacity-70">[ {label} ]</span>
      </div>
    </div>
  );
}
