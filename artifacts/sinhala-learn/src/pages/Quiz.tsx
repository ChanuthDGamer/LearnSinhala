import { useState, useEffect } from "react";
import { PageWrapper } from "@/components/PageWrapper";
import { allItems } from "@/data/sinhala";
import { allVocabulary, VocabItem } from "@/data/vocabulary";
import { useLearnState } from "@/hooks/use-learn-state";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

// Unified quiz item shape
type QuizItem = {
  id: string;
  sinhala: string;
  romanization: string;
  english: string;
};

type Question = {
  item: QuizItem;
  options: QuizItem[];
  type: "meaning" | "romanization";
};

const QUIZ_LENGTH = 10;

// Combine sinhala data items and vocabulary into one pool
const quizPool: QuizItem[] = [
  ...allItems.map(i => ({ id: i.id, sinhala: i.sinhala, romanization: i.romanization, english: i.english })),
  ...allVocabulary.map(v => ({ id: v.id, sinhala: v.sinhala, romanization: v.romanization, english: v.english })),
];

function generateQuiz(): Question[] {
  const shuffled = [...quizPool].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, QUIZ_LENGTH);

  return selected.map((item) => {
    const type = Math.random() > 0.5 ? "meaning" : "romanization";

    const wrongOptions = quizPool
      .filter(i => i.id !== item.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const options = [item, ...wrongOptions].sort(() => 0.5 - Math.random());
    return { item, options, type };
  });
}

export function QuizPage() {
  const { addQuizScore } = useLearnState();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setQuestions(generateQuiz());
  }, []);

  if (questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  const handleAnswer = (optionId: string) => {
    if (selectedOption || isAnimating) return;
    
    setSelectedOption(optionId);
    setIsAnimating(true);

    const isCorrect = optionId === currentQ.item.id;
    if (isCorrect) setScore((s) => s + 1);

    setTimeout(() => {
      if (currentIndex < QUIZ_LENGTH - 1) {
        setCurrentIndex((i) => i + 1);
        setSelectedOption(null);
        setIsAnimating(false);
      } else {
        setIsFinished(true);
        addQuizScore(score + (isCorrect ? 1 : 0), QUIZ_LENGTH);
        setIsAnimating(false);
      }
    }, 1200);
  };

  const restartQuiz = () => {
    setQuestions(generateQuiz());
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelectedOption(null);
  };

  if (isFinished) {
    const percentage = Math.round((score / QUIZ_LENGTH) * 100);
    let message = "Keep practicing!";
    if (percentage === 100) message = "Perfect! Amazing job!";
    else if (percentage >= 80) message = "Great work!";
    else if (percentage >= 60) message = "Good effort!";

    return (
      <PageWrapper className="flex flex-col items-center justify-center min-h-[70vh]">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card p-10 rounded-3xl shadow-lg border border-border text-center max-w-md w-full"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
          <p className="text-muted-foreground mb-8">{message}</p>
          
          <div className="text-6xl font-bold text-primary mb-8">
            {score}<span className="text-3xl text-muted-foreground">/{QUIZ_LENGTH}</span>
          </div>

          <button
            onClick={restartQuiz}
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> Play Again
          </button>
        </motion.div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-foreground">Knowledge Check</h1>
          <div className="bg-accent px-4 py-2 rounded-full font-medium text-foreground">
            {currentIndex + 1} / {QUIZ_LENGTH}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-accent rounded-full h-2 mb-12">
          <motion.div
            className="bg-primary h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex) / QUIZ_LENGTH) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border border-border"
          >
            <div className="text-center mb-10">
              <p className="text-muted-foreground mb-4 uppercase tracking-widest text-sm font-semibold">
                What is the {currentQ.type === "meaning" ? "meaning" : "pronunciation"} of:
              </p>
              <div className="sinhala-text text-7xl font-bold">
                {currentQ.item.sinhala}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const isCorrect = opt.id === currentQ.item.id;
                const showStatus = selectedOption !== null;

                let btnClass = "bg-background border-border hover:border-primary/50 hover:bg-accent/50";
                
                if (showStatus) {
                  if (isCorrect) {
                    btnClass = "bg-green-100 border-green-500 text-green-900";
                  } else if (isSelected) {
                    btnClass = "bg-red-100 border-red-500 text-red-900";
                  } else {
                    btnClass = "bg-background border-border opacity-50";
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleAnswer(opt.id)}
                    disabled={showStatus}
                    className={cn(
                      "p-5 rounded-2xl border-2 text-lg font-medium transition-all duration-300 flex items-center justify-between",
                      btnClass
                    )}
                  >
                    <span>{currentQ.type === "meaning" ? opt.english : opt.romanization}</span>
                    {showStatus && isCorrect && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                    {showStatus && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-600" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
