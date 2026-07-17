import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { InContentLeaderboardAd, NativeAd } from "@/components/ads";
import { QuizCard } from "@/components/QuizCard";
import { QUIZZES } from "@/lib/quizzes";

export const Route = createFileRoute("/quizzes")({
  component: QuizzesPage,
  head: () => ({
    meta: [
      { title: "All Nostalgia Quizzes — Vintage American Memories" },
      {
        name: "description",
        content:
          "Browse every American nostalgia quiz: 80s toys, retro candy, vintage cars, classic TV and more.",
      },
    ],
  }),
});

function QuizzesPage() {
  // Infinite-scroll feel: keep duplicating the deck.
  const [pages, setPages] = useState(2);
  useEffect(() => {
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 600) {
        setPages((p) => (p < 8 ? p + 1 : p));
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const deck = Array.from({ length: pages }).flatMap((_, p) =>
    QUIZZES.map((q, i) => ({ ...q, _key: `${p}-${i}-${q.slug}` })),
  );

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="font-serif text-4xl text-[var(--color-navy)] md:text-5xl">
          The Endless Nostalgia Wall
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-[var(--color-ink)]">
          Forgotten slang, drive-in nights, candy you can't find anymore — pick one and
          drift back to the good old days.
        </p>
      </section>

      <div className="mx-auto max-w-3xl px-4">
        <InContentLeaderboardAd />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {deck.map((q, idx) => (
            <div key={q._key}>
              <QuizCard quiz={q} eager={idx < 4} />
              {idx > 0 && idx % 8 === 0 && (
                <div className="mt-5">
                  <NativeAd />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-[var(--color-muted-foreground)]">
          Loading more nostalgia…
        </p>
      </section>
    </SiteLayout>
  );
}
