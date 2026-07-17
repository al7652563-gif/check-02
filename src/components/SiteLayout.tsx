import { Link } from "@tanstack/react-router";
import { StickyMobileAd } from "./ads";
import { LiveActivity } from "./LiveActivity";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-24">
      <header className="border-b-2 border-[var(--color-ink)] bg-[var(--color-cream)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="stamp bg-[var(--color-red)] text-[var(--color-cream)]">USA</span>
            <span className="font-serif text-xl text-[var(--color-navy)]">
              Nostalgia Quiz Club
            </span>
          </Link>
          <Link
            to="/quizzes"
            className="hidden text-sm font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:text-[var(--color-red)] sm:inline"
          >
            All Quizzes
          </Link>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <LiveActivity />
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-12 border-t-2 border-[var(--color-ink)] bg-[oklch(0.92_0.03_85)]">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-[var(--color-muted-foreground)]">
          © {new Date().getFullYear()} Nostalgia Quiz Club — Made in the USA 🇺🇸
        </div>
      </footer>
      <StickyMobileAd />
    </div>
  );
}
