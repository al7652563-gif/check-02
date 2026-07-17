import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { InContentMediumRectangleAd } from "@/components/ads";
import { getQuiz, relatedQuizzes } from "@/lib/quizzes";
import { QuizCard } from "@/components/QuizCard";

export const Route = createFileRoute("/quiz/$slug")({
  component: QuizPage,
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — Nostalgia Quiz` },
      {
        name: "description",
        content: "98% fail this American nostalgia quiz. Can you score perfect?",
      },
    ],
  }),
});

type Phase = "question" | "feedback" | "interstitial" | "done";

function QuizPage() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const quiz = getQuiz(slug);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("question");
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showedInterstitial, setShowedInterstitial] = useState(false);
  const [showedInterstitial2, setShowedInterstitial2] = useState(false);
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase === "feedback") {
      // Scroll down to the ad so it gets a real viewable impression
      adRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [i, phase]);

  if (!quiz) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="font-serif text-3xl">Quiz not found</h1>
          <Link to="/quizzes" className="retro-btn mt-6 inline-block bg-[var(--color-red)] px-6 py-3 text-[var(--color-cream)]">
            BROWSE QUIZZES
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const total = quiz.questions.length;
  const current = quiz.questions[i];
  const progress = useMemo(() => Math.round(((i + (phase !== "question" ? 1 : 0)) / total) * 100), [i, phase, total]);

  const pickAnswer = (idx: number) => {
    if (phase !== "question") return;
    setPicked(idx);
    if (idx === current.answer) setScore((s) => s + 1);
    setPhase("feedback");
  };

  const goNext = () => {
    const nextIndex = i + 1;
    if (nextIndex >= total) {
      navigate({ to: "/results/$slug", params: { slug }, search: { score, total } as never });
      return;
    }
    // Interstitial ad between question 2 and question 3
    if (!showedInterstitial && nextIndex === 2) {
      setShowedInterstitial(true);
      setPhase("interstitial");
      return;
    }
    // Interstitial ad between question 5 and question 6
    if (!showedInterstitial2 && nextIndex === 5) {
      setShowedInterstitial2(true);
      setPhase("interstitial");
      return;
    }
    setI(nextIndex);
    setPicked(null);
    setPhase("question");
  };

  const continueFromInterstitial = () => {
    setI((x) => x + 1);
    setPicked(null);
    setPhase("question");
  };

  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 pt-6">
        {/* Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm font-semibold text-[var(--color-navy)]">
            <span>
              Question {Math.min(i + 1, total)} / {total}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-[var(--color-ink)] bg-[var(--color-cream)]">
            <div
              className="h-full bg-[var(--color-red)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {phase === "interstitial" && (
          <InterstitialOverlay onDone={continueFromInterstitial} />
        )}

        <article className="paper-card rounded-lg p-5 md:p-8">
            <h1 className="font-serif text-2xl leading-tight text-[var(--color-navy)] md:text-3xl">
              {current.q}
            </h1>
            {current.image && (
              <img
                src={current.image}
                alt=""
                loading="lazy"
                width={1024}
                height={768}
                className="mt-4 h-48 w-full rounded border-2 border-[var(--color-ink)] object-cover md:h-64"
              />
            )}
            <div className="mt-6 grid gap-3">
              {current.options.map((opt, idx) => {
                const correct = idx === current.answer;
                const isPicked = picked === idx;
                const showState = phase === "feedback";
                const base =
                  "retro-btn w-full px-5 py-4 text-left text-lg font-semibold transition-colors";
                const cls = !showState
                  ? "bg-[var(--color-cream)] text-[var(--color-ink)] hover:bg-[var(--color-yellow)]"
                  : correct
                    ? "bg-[oklch(0.78_0.18_140)] text-[var(--color-ink)]"
                    : isPicked
                      ? "bg-[var(--color-red)] text-[var(--color-cream)]"
                      : "bg-[var(--color-cream)] text-[var(--color-ink)] opacity-70";
                return (
                  <button
                    key={opt}
                    onClick={() => pickAnswer(idx)}
                    disabled={showState}
                    className={`${base} ${cls}`}
                  >
                    <span className="mr-2 inline-block w-7 text-center font-display">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                    {showState && correct && <span className="float-right">✓</span>}
                    {showState && isPicked && !correct && <span className="float-right">✗</span>}
                  </button>
                );
              })}
            </div>

            {phase === "feedback" && (
              <div className="mt-6 flex items-center justify-between">
                <span className="font-serif text-lg text-[var(--color-navy)]">
                  {picked === current.answer ? "Nice memory! 🎉" : "Not quite — keep going!"}
                </span>
                <button
                  onClick={goNext}
                  className="retro-btn bg-[var(--color-red)] px-6 py-3 text-[var(--color-cream)]"
                >
                  NEXT QUESTION →
                </button>
              </div>
            )}
          </article>

        <div ref={adRef} className="my-6">
          <InContentMediumRectangleAd />
        </div>

        <RelatedTease slug={slug} />
      </div>
    </SiteLayout>
  );
}

function InterstitialOverlay({ onDone }: { onDone: () => void }) {
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onDone();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft, onDone]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-ink)]">
      <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-cream)] bg-black/40 text-base font-bold text-[var(--color-cream)]">
        {secondsLeft}
      </div>
      <div className="flex h-[480px] w-[320px] max-w-[90vw] items-center justify-center bg-[oklch(0.92_0.03_85)]">
        <span className="text-xs uppercase tracking-widest text-[var(--color-muted-foreground)] opacity-70">
          [ Interstitial Ad — 320×480 ]
        </span>
      </div>
    </div>
  );
}

function RelatedTease({ slug }: { slug: string }) {
  const related = relatedQuizzes(slug, 3);
  return (
    <section className="mt-8">
      <h3 className="font-serif text-2xl text-[var(--color-navy)]">More Nostalgia →</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {related.map((q) => (
          <QuizCard key={q.slug} quiz={q} />
        ))}
      </div>
    </section>
  );
}
