import { createFileRoute, Link } from "@tanstack/react-router";
import diner from "@/assets/hero-diner.jpg";
import { SiteLayout } from "@/components/SiteLayout";
import { QuizCard } from "@/components/QuizCard";
import { QUIZZES } from "@/lib/quizzes";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Only Real Americans Remember These Forgotten Slang Words — 98% Fail" },
      {
        name: "description",
        content:
          "The ultimate American nostalgia quiz. 98% of people fail. Test your memory of forgotten slang, retro TV, classic candy and more.",
      },
    ],
  }),
});

function Home() {
  const featured = QUIZZES.slice(0, 6);
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-[var(--color-ink)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div className="flex flex-col justify-center">
            <span className="stamp mb-4 self-start bg-[var(--color-navy)] text-[var(--color-cream)]">
              ★ Vintage Americana ★
            </span>
            <h1 className="font-serif text-4xl leading-[1.05] text-[var(--color-navy)] md:text-6xl">
              Only Real Americans Remember These{" "}
              <span className="text-[var(--color-red)]">Forgotten Slang Words</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--color-ink)] md:text-xl">
              <strong className="text-[var(--color-red)]">98% Fail</strong> This Nostalgia
              Quiz. Can you prove you grew up the old-school way?
            </p>
            <Link
              to="/quiz/$slug"
              params={{ slug: "forgotten-slang" }}
              className="retro-btn mt-6 inline-block self-start bg-[var(--color-red)] px-8 py-4 text-xl text-[var(--color-cream)]"
            >
              ► START THE QUIZ
            </Link>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                "10 quick questions",
                "Takes only 2 minutes",
                "Challenge your memory",
                "Compare with friends",
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 rounded border border-[var(--color-ink)] bg-[var(--color-card)] px-3 py-2"
                >
                  <span className="text-[var(--color-red)]">★</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="paper-card overflow-hidden rounded-lg rotate-1">
              <img
                src={diner}
                alt="Vintage American diner with classic red Cadillac at sunset"
                width={1536}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 stamp bg-[var(--color-yellow)] text-[var(--color-ink)] text-lg shadow-lg">
              EST. 1955
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-serif text-3xl text-[var(--color-navy)] md:text-4xl">
          Hot Quizzes This Week
        </h2>
        <p className="mt-1 text-[var(--color-muted-foreground)]">
          Pick a memory. We'll take you back.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((q, i) => (
            <QuizCard key={q.slug} quiz={q} eager={i < 3} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/quizzes"
            className="retro-btn inline-block bg-[var(--color-navy)] px-6 py-3 text-[var(--color-cream)]"
          >
            SEE ALL QUIZZES
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
