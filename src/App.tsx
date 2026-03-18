import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Subjects } from './pages/Subjects';
import { Analytics } from './pages/Analytics';
import { Profile } from './pages/Profile';
import { PremadeQuizzes } from './pages/PremadeQuizzes';
import { PremadeQuizPractice } from './pages/PremadeQuizPractice';
import { AIQuizGenerator } from './pages/AIQuizGenerator';
import { AIQuizPractice } from './pages/AIQuizPractice';

type Page = 'home' | 'subjects' | 'dashboard' | 'analytics' | 'profile' | 'premade-quizzes' | 'premade-quiz-practice' | 'ai-generator' | 'ai-quiz-practice';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageData, setPageData] = useState<any>({});

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as Page);
    if (data) {
      setPageData(data);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'subjects':
        return <Subjects onNavigate={handleNavigate} />;
      case 'premade-quizzes':
        return <PremadeQuizzes onNavigate={handleNavigate} />;
      case 'premade-quiz-practice':
        return <PremadeQuizPractice quiz={pageData.quiz} topic={pageData.topic} onNavigate={handleNavigate} />;
      case 'ai-generator':
        return <AIQuizGenerator onNavigate={handleNavigate} />;
      case 'ai-quiz-practice':
        return <AIQuizPractice quiz={pageData.quiz} onNavigate={handleNavigate} />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
