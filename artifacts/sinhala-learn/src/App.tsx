import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Sidebar } from '@/components/Sidebar';
import { HomePage } from '@/pages/Home';
import { VowelsPage } from '@/pages/Vowels';
import { ConsonantsPage } from '@/pages/Consonants';
import { PhrasesPage } from '@/pages/Phrases';
import { NumbersPage } from '@/pages/Numbers';
import { FlashcardsPage } from '@/pages/Flashcards';
import { QuizPage } from '@/pages/Quiz';
import { TranslatorPage } from '@/pages/Translator';
import { LearningPage } from '@/pages/Learning';
import { PracticePage } from '@/pages/Practice';
import { AiTutorPage } from '@/pages/AiTutor';

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/translator" component={TranslatorPage} />
      <Route path="/learning" component={LearningPage} />
      <Route path="/vowels" component={VowelsPage} />
      <Route path="/consonants" component={ConsonantsPage} />
      <Route path="/phrases" component={PhrasesPage} />
      <Route path="/numbers" component={NumbersPage} />
      <Route path="/practice" component={PracticePage} />
      <Route path="/flashcards" component={FlashcardsPage} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/ai-tutor" component={AiTutorPage} />
      {/* Fallback to Home if not found */}
      <Route component={HomePage} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Router />
        </main>
      </div>
    </WouterRouter>
  );
}

export default App;
