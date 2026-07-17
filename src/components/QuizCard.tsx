import { Link } from "@tanstack/react-router";
import type { Quiz } from "@/lib/quizzes";

export function QuizCard({ quiz, eager = false }: { quiz: Quiz; eager?: boolean }) {
  return (
    <Link
      to="/quiz/$slug"
      params={{ slug: quiz.slug }}
      className="paper-card group block overflow-hidden rounded-lg transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={quiz.image}
          alt={quiz.title}
          loading={eager ? "eager" : "lazy"}
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 stamp bg-[var(--color-red)] text-[var(--color-cream)] text-xs">
          NOSTALGIA
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-xl leading-tight text-[var(--color-navy)]">
          {quiz.title}
        </h3>
        <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">{quiz.subtitle}</p>
        <span className="retro-btn mt-3 inline-block bg-[var(--color-yellow)] px-4 py-2 text-sm text-[var(--color-ink)]">
          PLAY QUIZ →
        </span>
      </div>
    </Link>
  );
}
