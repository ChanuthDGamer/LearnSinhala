import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { vowels, consonants, phrases, numbers } from "@/data/sinhala";
import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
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

          <div className="flex flex-col md:flex-row items-center gap-8 z-10 relative">
            {/* Circle */}
            <div className="w-28 h-28 rounded-full border-8 border-accent flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-primary">{overallProgress}%</span>
            </div>

            {/* Text + bar + button */}
            <div className="flex-1 w-full space-y-4">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-0.5">Your Progress</h2>
                <p className="text-sm text-muted-foreground">
                  {hasProgress
                    ? `You've mastered ${totalLearned} of ${totalItems} items.`
                    : "You haven't started yet — let's change that!"}
                </p>
              </div>

              <div className="w-full bg-accent rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-primary h-full rounded-full"
                />
              </div>

              <Link href="/learning">
                <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold cursor-pointer hover:bg-primary/90 transition-colors text-sm">
                  {hasProgress ? "Continue Learning" : "Start Learning"}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
