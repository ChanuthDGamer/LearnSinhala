import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { phrases } from "@/data/sinhala";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function PhrasesPage() {
  const { state, toggleLearned } = useLearnState();

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-3">Basic Phrases</h1>
        <p className="text-muted-foreground text-lg">
          Essential phrases for everyday conversation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {phrases.map((phrase, index) => {
          const isLearned = state.learnedPhrases.includes(phrase.id);
          return (
            <motion.div
              key={phrase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              onClick={() => toggleLearned("learnedPhrases", phrase.id)}
              className={cn(
                "flex items-center p-5 rounded-2xl cursor-pointer transition-all duration-300 border-2 group",
                isLearned
                  ? "bg-primary/5 border-primary shadow-sm"
                  : "bg-card border-transparent shadow hover:shadow-md hover:border-primary/30"
              )}
            >
              <div className="flex-1">
                <div className="sinhala-text text-3xl font-bold text-foreground mb-2">{phrase.sinhala}</div>
                <div className="text-base font-medium text-foreground">{phrase.english}</div>
                <div className="text-sm text-muted-foreground italic">{phrase.romanization}</div>
              </div>
              <div className="ml-4 shrink-0">
                {isLearned ? (
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-muted group-hover:border-primary/50 transition-colors" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
