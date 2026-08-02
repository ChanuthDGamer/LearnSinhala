import { PageWrapper } from "@/components/PageWrapper";
import { useLearnState } from "@/hooks/use-learn-state";
import { vowels, consonants, phrases, numbers } from "@/data/sinhala";
import { motion } from "framer-motion";
import { Flame, Star, BookOpen, Award, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function HomePage() {
  const { state } = useLearnState();

  const totalVowels = vowels.length;
  const totalConsonants = consonants.length;
  const totalPhrases = phrases.length;
  const totalNumbers = numbers.length;

  const learnedVowels = state.learnedVowels.length;
  const learnedConsonants = state.learnedConsonants.length;
  const learnedPhrases = state.learnedPhrases.length;
  const learnedNumbers = state.learnedNumbers.length;

  const totalItems = totalVowels + totalConsonants + totalPhrases + totalNumbers;
  const totalLearned = learnedVowels + learnedConsonants + learnedPhrases + learnedNumbers;
  const overallProgress = Math.round((totalLearned / totalItems) * 100) || 0;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <PageWrapper>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Ayubowan! 👋</h1>
            <p className="text-muted-foreground text-lg">{today}</p>
          </div>
          <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm border border-border">
            <Flame className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">{state.streak} Day Streak</span>
          </div>
        </header>

        <section className="bg-card rounded-3xl p-6 md:p-8 shadow-sm border border-border flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="flex-1 space-y-6 z-10 w-full">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Your Progress</h2>
              <p className="text-muted-foreground">You've mastered {totalLearned} out of {totalItems} items.</p>
            </div>
            
            <div className="w-full bg-accent rounded-full h-4 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-primary h-full rounded-full"
              />
            </div>

            <Link href="/flashcards">
              <div className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold cursor-pointer hover:bg-primary/90 transition-colors">
                Continue Learning <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>

          <div className="w-32 h-32 rounded-full border-8 border-accent flex items-center justify-center z-10 shrink-0">
            <div className="text-3xl font-bold text-primary">{overallProgress}%</div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Vowels" 
            learned={learnedVowels} 
            total={totalVowels} 
            icon={<BookOpen className="w-6 h-6 text-secondary" />}
            color="bg-secondary/10"
            href="/vowels"
          />
          <StatCard 
            title="Consonants" 
            learned={learnedConsonants} 
            total={totalConsonants} 
            icon={<BookOpen className="w-6 h-6 text-secondary" />}
            color="bg-secondary/10"
            href="/consonants"
          />
          <StatCard 
            title="Phrases" 
            learned={learnedPhrases} 
            total={totalPhrases} 
            icon={<Star className="w-6 h-6 text-primary" />}
            color="bg-primary/10"
            href="/phrases"
          />
          <StatCard 
            title="Numbers" 
            learned={learnedNumbers} 
            total={totalNumbers} 
            icon={<Award className="w-6 h-6 text-teal-600" />}
            color="bg-teal-600/10"
            href="/numbers"
          />
        </div>
      </div>
    </PageWrapper>
  );
}

function StatCard({ title, learned, total, icon, color, href }: { title: string, learned: number, total: number, icon: React.ReactNode, color: string, href: string }) {
  const percent = Math.round((learned / total) * 100) || 0;
  
  return (
    <Link href={href}>
      <div className="bg-card p-5 rounded-2xl shadow-sm border border-border cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${color}`}>
            {icon}
          </div>
          <span className="text-sm font-medium text-muted-foreground">{percent}%</span>
        </div>
        <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground">{learned} / {total} learned</p>
      </div>
    </Link>
  );
}
