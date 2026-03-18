import { useState, useEffect } from 'react';
import { Sparkles, Loader, Zap, BookOpen, BarChart2, Settings } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Subject, Topic } from '../types';

interface AIQuizGeneratorProps {
  onNavigate: (page: string, data?: any) => void;
}

export function AIQuizGenerator({ onNavigate }: AIQuizGeneratorProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [numQuestions, setNumQuestions] = useState(10);
  const [quizTitle, setQuizTitle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuizzes, setGeneratedQuizzes] = useState<any[]>([]);

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchTopics(selectedSubject);
    }
  }, [selectedSubject]);

  const fetchSubjects = async () => {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .order('name');

      if (error) throw error;
      setSubjects(data || []);
      if (data && data.length > 0) {
        setSelectedSubject(data[0].id);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchTopics = async (subjectId: string) => {
    try {
      const { data, error } = await supabase
        .from('topics')
        .select('*')
        .eq('subject_id', subjectId)
        .order('order_index');

      if (error) throw error;
      setTopics(data || []);
      setSelectedTopics([]);
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };

  const toggleTopicSelection = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const generateQuiz = async () => {
    if (selectedTopics.length === 0) {
      alert('Please select at least one topic');
      return;
    }

    setIsGenerating(true);

    const topicNames = topics
      .filter((t) => selectedTopics.includes(t.id))
      .map((t) => t.name)
      .join(', ');

    const prompt = `Generate ${numQuestions} multiple choice questions for NEET exam preparation on the following topics: ${topicNames}. Difficulty level: ${difficulty}. Format each question as JSON with keys: question_text, option_a, option_b, option_c, option_d, correct_answer (a/b/c/d), explanation.`;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-quiz`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            prompt,
            num_questions: numQuestions,
            difficulty,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to generate quiz');
      }

      const data = await response.json();

      const newQuiz = {
        id: `ai-quiz-${Date.now()}`,
        title: quizTitle || `AI Quiz - ${new Date().toLocaleDateString()}`,
        subject: subjects.find((s) => s.id === selectedSubject)?.name,
        topics: topicNames,
        difficulty,
        questionCount: numQuestions,
        questions: data.questions || [],
        generatedAt: new Date().toISOString(),
        score: null,
      };

      setGeneratedQuizzes([newQuiz, ...generatedQuizzes]);
      setQuizTitle('');
      alert('Quiz generated successfully!');
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartQuiz = (quiz: any) => {
    onNavigate('ai-quiz-practice', { quiz });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">AI Quiz Generator</h1>
        <p className="text-gray-600 mt-1">Create custom quizzes powered by AI</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-24 space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Subject</label>
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject.id)}
                    className={`w-full px-4 py-3 rounded-lg font-medium text-left transition-all ${
                      selectedSubject === subject.id
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {subject.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Select Topics
              </label>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {topics.map((topic) => (
                  <label key={topic.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTopics.includes(topic.id)}
                      onChange={() => toggleTopicSelection(topic.id)}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600"
                    />
                    <span className="text-sm text-gray-700">{topic.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Difficulty</label>
              <div className="space-y-2">
                {(['easy', 'medium', 'hard'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`w-full px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      difficulty === level
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Number of Questions
              </label>
              <input
                type="number"
                min="5"
                max="50"
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Quiz Title (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Biology Chapter 5 Quiz"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500"
              />
            </div>

            <button
              onClick={generateQuiz}
              disabled={isGenerating || selectedTopics.length === 0}
              className={`w-full px-6 py-4 rounded-lg font-bold transition-all flex items-center justify-center space-x-2 ${
                isGenerating || selectedTopics.length === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Quiz</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          {generatedQuizzes.length === 0 ? (
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-12 text-center border-2 border-dashed border-blue-200">
              <Sparkles className="w-16 h-16 text-blue-600 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Quizzes Generated Yet</h3>
              <p className="text-gray-600 mb-6">
                Select topics from the left panel and click "Generate Quiz" to create your first AI-powered quiz
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t-2 border-dashed border-blue-200">
                <div className="flex flex-col items-center">
                  <Settings className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="font-semibold text-gray-900">Configure</div>
                  <div className="text-sm text-gray-600">Select topics & difficulty</div>
                </div>
                <div className="flex flex-col items-center">
                  <Zap className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="font-semibold text-gray-900">Generate</div>
                  <div className="text-sm text-gray-600">AI creates questions</div>
                </div>
                <div className="flex flex-col items-center">
                  <BarChart2 className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="font-semibold text-gray-900">Practice</div>
                  <div className="text-sm text-gray-600">Track your progress</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Generated Quizzes ({generatedQuizzes.length})</h2>
              </div>

              {generatedQuizzes.map((quiz, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{quiz.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{quiz.topics}</p>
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
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{quiz.questionCount}</div>
                        <div className="text-sm text-gray-600">questions</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                      <div className="flex items-center space-x-1">
                        <BookOpen className="w-4 h-4" />
                        <span>{quiz.subject}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>Generated {new Date(quiz.generatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartQuiz(quiz)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                    >
                      Start Practice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
