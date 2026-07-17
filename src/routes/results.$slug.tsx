import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { InContentLargeRectangleAd, InContentLeaderboardAd } from "@/components/ads";
import { QuizCard } from "@/components/QuizCard";
import { getQuiz, relatedQuizzes, QUIZZES } from "@/lib/quizzes";
import badge from "@/assets/badge.png";

type Search = { score?: number; total?: number };

export const Route = createFileRoute("/results/$slug")({
  component: ResultsPage,
  validateSearch: (s: Record<string, unknown>): Search => ({
    score: typeof s.score === "number" ? s.score : Number(s.score) || 0,
    total: typeof s.total === "number" ? s.total : Number(s.total) || 10,
  }),
  head: ({ params }) => ({
    meta: [{ title: `Your ${params.slug.replace(/-/g, " ")} Results` }],
  }),
});

function ResultsPage() {
  const { slug } = Route.useParams();
  const { score = 0, total = 10 } = Route.useSearch();
  const quiz = getQuiz(slug);
  const pct = Math.round((score / Math.max(total, 1)) * 100);

  const verdict =
    pct >= 80
      ? "You Are Officially Old School American!"
      : pct >= 50
        ? "You Still Remember More Than Most People!"
        : "Your Memory Needs a Little Polishing — Try Another!";

  const related = relatedQuizzes(slug, 4);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 pt-8">
        <div className="paper-card rounded-lg p-6 text-center md:p-10">
          <img src={badge} alt="" width={160} height={160} className="mx-auto h-36 w-36" />
          <h1 className="mt-4 font-serif text-3xl text-[var(--color-red)] md:text-5xl">
            {verdict}
          </h1>
          <p className="mt-3 text-xl text-[var(--color-navy)]">
            You scored{" "}
            <strong>
              {score} / {total}
            </strong>{" "}
            ({pct}%)
          </p>
          <div className="mx-auto mt-4 max-w-md">
            <div className="h-4 overflow-hidden rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-cream)]">
              <div className="h-full bg-[var(--color-yellow)]" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
              Top 12% of Americans ages 35+ score above 70%.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ShareButton label="Share on Facebook" url={`https://www.facebook.com/sharer/sharer.php?u=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`} bg="bg-[var(--color-navy)]" />
            <ShareButton label="Tweet Score" url={`https://twitter.com/intent/tweet?text=I+scored+${pct}%25+on+the+${quiz?.title || "Nostalgia"}+quiz!`} bg="bg-[var(--color-red)]" />
            <Link
              to="/quiz/$slug"
              params={{ slug }}
              className="retro-btn bg-[var(--color-yellow)] px-5 py-3 text-[var(--color-ink)]"
            >
              REPLAY
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-6">
        <InContentLargeRectangleAd />
      </div>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="font-serif text-3xl text-[var(--color-navy)] md:text-4xl">
          Related Nostalgia Quizzes
        </h2>
        <p className="mt-1 text-[var(--color-muted-foreground)]">
          People who took this also loved these:
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((q) => (
            <QuizCard key={q.slug} quiz={q} />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4">
        <InContentLeaderboardAd />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-serif text-3xl text-[var(--color-navy)] md:text-4xl">
          Leaderboard Vibes 🏆
        </h2>
        <ol className="paper-card mt-5 divide-y-2 divide-[var(--color-ink)] rounded-lg">
          {[
            { name: "Betty from Ohio", s: 10 },
            { name: "Frank from Texas", s: 10 },
            { name: "Maggie from Florida", s: 9 },
            { name: "You", s: score },
            { name: "Don from Michigan", s: 8 },
          ]
            .sort((a, b) => b.s - a.s)
            .map((row, idx) => (
              <li
                key={idx}
                className={`flex items-center justify-between px-5 py-3 ${
                  row.name === "You" ? "bg-[var(--color-yellow)]" : ""
                }`}
              >
                <span className="font-semibold">
                  #{idx + 1} {row.name}
                </span>
                <span className="font-display text-[var(--color-red)]">{row.s} / 10</span>
              </li>
            ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-serif text-3xl text-[var(--color-navy)]">Keep Playing →</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZZES.slice(0, 6).map((q) => (
            <QuizCard key={q.slug} quiz={q} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

function ShareButton({ label, url, bg }: { label: string; url: string; bg: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`retro-btn ${bg} px-5 py-3 text-[var(--color-cream)]`}
    >
      {label}
    </a>
  );
}
