import { PageWrapper } from "@/components/PageWrapper";
import { ItemCard } from "@/components/ItemCard";
import { vowels } from "@/data/sinhala";
import { useLearnState } from "@/hooks/use-learn-state";

export function VowelsPage() {
  const { state, toggleLearned } = useLearnState();

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-3">Vowels (ස්වර)</h1>
        <p className="text-muted-foreground text-lg">
          Sinhala has 18 vowels. Tap a card to mark it as learned.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        {vowels.map((vowel, index) => (
          <ItemCard
            key={vowel.id}
            sinhala={vowel.sinhala}
            romanization={vowel.romanization}
            english={vowel.english}
            isLearned={state.learnedVowels.includes(vowel.id)}
            onClick={() => toggleLearned("learnedVowels", vowel.id)}
            index={index}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
