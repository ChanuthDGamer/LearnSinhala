import { PageWrapper } from "@/components/PageWrapper";
import { ItemCard } from "@/components/ItemCard";
import { consonants } from "@/data/sinhala";
import { useLearnState } from "@/hooks/use-learn-state";

export function ConsonantsPage() {
  const { state, toggleLearned } = useLearnState();

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-3">Consonants (ව්‍යඤ්ජන)</h1>
        <p className="text-muted-foreground text-lg">
          Master the 41 consonants. They form the building blocks of most words.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        {consonants.map((consonant, index) => (
          <ItemCard
            key={consonant.id}
            sinhala={consonant.sinhala}
            romanization={consonant.romanization}
            english={consonant.english}
            isLearned={state.learnedConsonants.includes(consonant.id)}
            onClick={() => toggleLearned("learnedConsonants", consonant.id)}
            index={index}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
