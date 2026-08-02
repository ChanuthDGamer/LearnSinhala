import { useState, useEffect } from "react";
import { PageWrapper } from "@/components/PageWrapper";
import { vowels, consonants, phrases, numbers, FlashcardItem } from "@/data/sinhala";
import { useLearnState } from "@/hooks/use-learn-state";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw, ThumbsUp, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type DeckType = "all" | "vowels" | "consonants" | "phrases" | "numbers";

export function FlashcardsPage() {
  const { state, toggleLearned } = useLearnState();
  const [activeDeck, setActiveDeck] = useState<DeckType>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // We want to randomize the deck only once when selected to prevent reshuffling on re-renders
  const [shuffledDecks, setShuffledDecks] = useState<{ [key in DeckType]: FlashcardItem[] } | null>(null);

  useEffect(() => {
    setShuffledDecks({
      all: [...vowels, ...consonants, ...phrases, ...numbers].sort(() => 0.5 - Math.random()),
      vowels: [...vowels].sort(() => 0.5 - Math.random()),
      consonants: [...consonants].sort(() => 0.5 - Math.random()),
      phrases: [...phrases].sort(() => 0.5 - Math.random()),
      numbers: [...numbers].sort(() => 0.5 - Math.random()),
    });
  }, []);

  if (!shuffledDecks) return null;

  const currentCards = shuffledDecks[activeDeck];
  if (currentCards.length === 0) return null;

  const currentCard = currentCards[currentIndex];

  // Helper to determine the state key for toggleLearned
  const getStateKey = (type: string) => {
    switch (type) {
      case "vowel": return "learnedVowels";
      case "consonant": return "learnedConsonants";
      case "phrase": return "learnedPhrases";
      case "number": return "learnedNumbers";
      default: return "learnedVowels";
    }
  };

  const isCardLearned = (card: FlashcardItem) => {
    const key = getStateKey(card.type) as keyof Omit<typeof state, 'quizScores' | 'streak' | 'lastActiveDate'>;
    return (state[key] as string[]).includes(card.id);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % currentCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + currentCards.length) % currentCards.length);
    }, 150);
  };

  const markLearned = (learned: boolean) => {
    const currentlyLearned = isCardLearned(currentCard);
    if (learned !== currentlyLearned) {
      toggleLearned(getStateKey(currentCard.type) as any, currentCard.id);
    }
    handleNext();
  };

  const changeDeck = (deck: DeckType) => {
    setActiveDeck(deck);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <PageWrapper className="flex flex-col h-full max-h-[90vh] md:max-h-none">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-4">Practice Flashcards</h1>
        
        {/* Deck Selector */}
        <div className="flex flex-wrap gap-2">
          {(["all", "vowels", "consonants", "phrases", "numbers"] as DeckType[]).map((deck) => (
            <button
              key={deck}
              onClick={() => changeDeck(deck)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize",
                activeDeck === deck
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-accent"
              )}
            >
              {deck}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-8">
        <div className="w-full max-w-md perspective-1000 relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDeck}-${currentIndex}-${isFlipped}`}
              initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: isFlipped ? 90 : -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsFlipped(!isFlipped)}
              className={cn(
                "w-full aspect-[4/3] rounded-3xl cursor-pointer p-8 flex flex-col items-center justify-center text-center shadow-xl border border-border/50",
                isFlipped ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              {!isFlipped ? (
                <>
                  <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                    {currentCard.type}
                  </div>
                  <div className="sinhala-text text-8xl font-bold leading-tight">
                    {currentCard.sinhala}
                  </div>
                  <div className="absolute bottom-6 flex items-center gap-2 text-muted-foreground text-sm">
                    <RotateCcw className="w-4 h-4" /> Tap to flip
                  </div>
                </>
              ) : (
                <>
                  <div className="text-4xl font-bold mb-4">{currentCard.english}</div>
                  <div className="text-2xl opacity-90 italic">{currentCard.romanization}</div>
                  <div className="sinhala-text text-3xl mt-6 opacity-80">{currentCard.sinhala}</div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 w-full max-w-sm">
            <button
              onClick={() => markLearned(false)}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-card hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm font-medium border border-border"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Need Practice</span>
            </button>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-card hover:bg-accent transition-colors shadow-sm border border-border"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-muted-foreground font-medium text-sm w-12 text-center">
                {currentIndex + 1} / {currentCards.length}
              </div>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-card hover:bg-accent transition-colors shadow-sm border border-border"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => markLearned(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-card hover:bg-green-50 hover:text-green-600 transition-colors shadow-sm font-medium border border-border"
            >
              <span className="hidden sm:inline">Got It</span>
              <ThumbsUp className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
}
