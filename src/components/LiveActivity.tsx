import { useEffect, useState } from "react";

export function LiveActivity() {
  const [count, setCount] = useState(1284);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 7) - 2);
    }, 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-yellow)] px-3 py-1 text-sm font-semibold text-[var(--color-ink)]">
      <span className="live-dot inline-block h-2 w-2 rounded-full bg-[var(--color-red)]" />
      {count.toLocaleString()} Americans playing right now
    </div>
  );
}
