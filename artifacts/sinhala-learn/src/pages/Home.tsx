import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { vowels, consonants, phrases, numbers } from "@/data/sinhala";
import { motion } from "framer-motion";
import { Flame, ArrowRight, BookOpen, Brain } from "lucide-react";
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

            {/* Two metrics side by side */}
            <div className="grid grid-cols-2 gap-4">
              {/* Words learned */}
              <div className="bg-accent/50 rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
                  <BookOpen className="w-3.5 h-3.5" />
                  Words Learned
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {totalLearned}
                  <span className="text-sm font-normal text-muted-foreground ml-1">/ {totalItems}</span>
                </p>
                <div className="w-full bg-background rounded-full h-1.5 overflow-hidden mt-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${overallProgress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-primary h-full rounded-full"
                  />
                </div>
              </div>

              {/* Quiz accuracy */}
              <div className="bg-accent/50 rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
                  <Brain className="w-3.5 h-3.5" />
                  Quiz Accuracy
                </div>
                {quizAccuracy !== null ? (
                  <p className="text-2xl font-bold text-foreground">
                    {quizAccuracy}
                    <span className="text-sm font-normal text-muted-foreground ml-0.5">%</span>
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground pt-1">No quizzes yet</p>
                )}
                {quizAccuracy !== null && (
                  <div className="w-full bg-background rounded-full h-1.5 overflow-hidden mt-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${quizAccuracy}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
                      className="bg-violet-500 h-full rounded-full"
                    />
                  </div>
                )}
              </div>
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
