import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { vowels, consonants, phrases, numbers } from "@/data/sinhala";
import { motion } from "framer-motion";
import { Flame, ArrowRight, BookOpen, Brain } from "lucide-react";

function CircleProgress({
  percent,
  label,
  sublabel,
  icon: Icon,
}: {
  percent: number | null;
  label: string;
  sublabel: string;
  icon: React.ElementType;
}) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = percent !== null ? (percent / 100) * circ : 0;

  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 88 88">
          {/* Track */}
          <circle cx="44" cy="44" r={r} fill="none" strokeWidth="8" className="stroke-accent" />
          {/* Fill */}
          <motion.circle
            cx="44" cy="44" r={r}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className="stroke-primary"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - dash }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-primary">
            {percent !== null ? `${percent}%` : "—"}
          </span>
        </div>
      </div>
      <div className="text-center">
        <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-0.5">
          <Icon className="w-3.5 h-3.5" />
          <span className="font-medium">{label}</span>
        </div>
        <p className="text-sm text-foreground font-semibold">{sublabel}</p>
      </div>
    </div>
  );
}
import { Link } from "wouter";

export function HomePage() {
  const { state } = useLearnState();

  const totalItems =
    vowels.length + consonants.length + phrases.length + numbers.length;
  const totalLearned =
    state.learnedVowels.length +
    state.learnedConsonants.length +
    state.learnedPhrases.length +
    state.learnedNumbers.length;
  const overallProgress = Math.round((totalLearned / totalItems) * 100) || 0;
  const hasProgress = totalLearned > 0;

  // Quiz accuracy across all attempts
  const totalCorrect = state.quizScores.reduce((sum, s) => sum + s.score, 0);
  const totalAnswered = state.quizScores.reduce((sum, s) => sum + s.total, 0);
  const quizAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Brand header */}
        <div className="text-center">
          <span className="text-2xl font-bold text-primary tracking-tight">
            <img src="/elephant-icon.png" alt="LearnSinhala" className="w-8 h-8 object-contain inline-block mr-1 align-middle" />
            LearnSinhala
          </span>
        </div>

        {/* Welcome header */}
        <header>
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-3xl font-bold text-foreground">Ayubowan! 👋</h1>
            {state.streak > 0 && (
              <div className="flex items-center gap-1.5 bg-card border border-border px-3 py-1.5 rounded-full shadow-sm text-sm font-semibold text-foreground">
                <Flame className="w-4 h-4 text-primary" />
                {state.streak} day streak
              </div>
            )}
          </div>
          <p className="text-xl text-primary font-medium mb-1">ආයුබෝවන්</p>
          <p className="text-muted-foreground text-sm">{today}</p>
        </header>

        {/* App description */}
        <section>
          <p className="text-foreground/80 text-base leading-relaxed">
            Learn Sinhala through interactive lessons, flashcards, quizzes, and
            instant translation. Designed to make learning the language simple,
            engaging, and accessible for learners around the world.
          </p>
        </section>

        {/* Progress card */}
        <section className="bg-card rounded-3xl p-6 md:p-8 shadow-sm border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-56 h-56 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

          <div className="z-10 relative space-y-6">
            <h2 className="text-xl font-bold text-foreground">Your Progress</h2>

            {/* Two circle metrics side by side */}
            <div className="flex justify-around gap-4">
              <CircleProgress
                percent={overallProgress}
                label="Words Learned"
                sublabel={`${totalLearned} / ${totalItems}`}
                icon={BookOpen}
              />
              <CircleProgress
                percent={quizAccuracy}
                label="Quiz Accuracy"
                sublabel={quizAccuracy !== null ? `${totalCorrect} / ${totalAnswered} correct` : "No quizzes yet"}
                icon={Brain}
              />
            </div>

            {/* CTA */}
            <Link href="/learning">
              <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold cursor-pointer hover:bg-primary/90 transition-colors text-sm">
                {hasProgress ? "Continue Learning" : "Start Learning"}
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
