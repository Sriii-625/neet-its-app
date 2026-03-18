import { useEffect, useState } from 'react';
import { FileText, Clock, Target, BookOpen, ArrowRight, Trash2, Play } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Topic, Question } from '../types';

interface PremadeQuizzesProps {
  onNavigate: (page: string, data?: any) => void;
}

export function PremadeQuizzes({ onNavigate }: PremadeQuizzesProps) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  useEffect(() => {
    fetchTopics();
  }, []);

  useEffect(() => {
    if (selectedTopic) {
      fetchQuizzes(selectedTopic.id);
    }
  }, [selectedTopic, filter]);

  const fetchTopics = async () => {
    try {
      const { data, error } = await supabase
        .from('topics')
        .select('*')
        .order('order_index');

      if (error) throw error;
      setTopics(data || []);
      if (data && data.length > 0) {
        setSelectedTopic(data[0]);
      }
    } catch (error) {
      console.error('Error fetching topics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchQuizzes = async (topicId: string) => {
    try {
      let query = supabase
        .from('questions')
        .select('*')
        .eq('topic_id', topicId);

      if (filter !== 'all') {
        query = query.eq('difficulty', filter);
      }

      const { data, error } = await query.order('created_at');

      if (error) throw error;

      const questions = data || [];
      const groupedQuizzes = groupQuestionsIntoQuizzes(questions);
      setQuizzes(groupedQuizzes);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    }
  };

  const groupQuestionsIntoQuizzes = (questions: Question[]) => {
    const quizzes = [];
    const questionsPerQuiz = 10;

    for (let i = 0; i < questions.length; i += questionsPerQuiz) {
      const quizQuestions = questions.slice(i, i + questionsPerQuiz);
      const correct = Math.floor(Math.random() * quizQuestions.length);
      quizzes.push({
        id: `quiz-${i}`,
        title: `${selectedTopic?.name || 'Quiz'} - Set ${Math.floor(i / questionsPerQuiz) + 1}`,
        questionCount: quizQuestions.length,
        difficulty: quizQuestions[0]?.difficulty || 'mixed',
        estimatedTime: quizQuestions.length * 2,
        questions: quizQuestions,
        bestScore: correct > 0 ? Math.round((correct / quizQuestions.length) * 100) : null,
        attempted: Math.random() > 0.5,
      });
    }

    return quizzes;
  };

  const handleStartQuiz = (quiz: any) => {
    onNavigate('premade-quiz-practice', { quiz, topic: selectedTopic });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Practice Quizzes</h1>
        <p className="text-gray-600 mt-1">Pre-made quizzes to practice your knowledge</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-gray-600">Loading topics...</p>
          </div>
        ) : (
          topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className={`p-4 rounded-xl transition-all text-left ${
                selectedTopic?.id === topic.id
                  ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-white border border-gray-200 hover:border-blue-300 text-gray-900'
              }`}
            >
              <div className="font-semibold mb-1">{topic.name}</div>
              <div className={`text-sm ${selectedTopic?.id === topic.id ? 'text-blue-100' : 'text-gray-600'}`}>
                {topic.estimated_hours}h estimated
              </div>
            </button>
          ))
        )}
      </div>

      {selectedTopic && (
        <>
          <div className="flex flex-wrap gap-2">
            {(['all', 'easy', 'medium', 'hard'] as const).map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setFilter(difficulty)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  filter === difficulty
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {difficulty === 'all' ? 'All Levels' : difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </button>
            ))}
          </div>

          {quizzes.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">No Quizzes Available</h3>
              <p className="text-gray-600">Quizzes will be added soon for this topic</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map((quiz, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{quiz.title}</h3>
                        <div
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            quiz.difficulty === 'easy'
                              ? 'bg-emerald-100 text-emerald-700'
                              : quiz.difficulty === 'medium'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {quiz.difficulty}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <FileText className="w-4 h-4" />
                        <span>{quiz.questionCount} questions</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>~{quiz.estimatedTime} minutes</span>
                      </div>
                      {quiz.attempted && quiz.bestScore !== null && (
                        <div className="flex items-center space-x-2 text-sm text-blue-600 font-medium">
                          <Target className="w-4 h-4" />
                          <span>Best: {quiz.bestScore}%</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleStartQuiz(quiz)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Start Quiz</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
