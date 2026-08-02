import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { numbers } from "@/data/sinhala";
import { ItemCard } from "@/components/ItemCard";

export function NumbersPage() {
  const { state, toggleLearned } = useLearnState();

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-3">Numbers 1-20</h1>
        <p className="text-muted-foreground text-lg">
          Learn to count in Sinhala.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {numbers.map((number, index) => (
          <ItemCard
            key={number.id}
            sinhala={number.sinhala}
            romanization={number.romanization}
            english={number.english}
            isLearned={state.learnedNumbers.includes(number.id)}
            onClick={() => toggleLearned("learnedNumbers", number.id)}
            index={index}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
