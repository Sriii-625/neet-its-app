import { useState, useEffect } from 'react';
import { Clock, CheckCircle2, XCircle, ArrowRight, RotateCcw, BookOpen, Award, Sparkles } from 'lucide-react';

interface AIQuizPracticeProps {
  quiz?: any;
  onNavigate: (page: string) => void;
}

export function AIQuizPractice({ quiz, onNavigate }: AIQuizPracticeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No Quiz Selected</h2>
        <p className="text-gray-600 mb-6">Please generate or select a quiz to start practicing</p>
        <button
          onClick={() => onNavigate('ai-generator')}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2 mx-auto"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate Quiz</span>
        </button>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentIndex];
  const correctAnswers = answers.filter((a) => a.correct).length;
  const accuracy = answers.length > 0 ? Math.round((correctAnswers / answers.length) * 100) : 0;
  const isComplete = currentIndex === quiz.questions.length - 1 && showExplanation;

  const handleAnswerSelect = (answer: string) => {
    if (showExplanation) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;
    setAnswers([...answers, { questionId: currentQuestion.id, correct: isCorrect }]);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnswers([]);
    setTimeElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const options = [
    { key: 'a', text: currentQuestion.option_a },
    { key: 'b', text: currentQuestion.option_b },
    { key: 'c', text: currentQuestion.option_c },
    { key: 'd', text: currentQuestion.option_d },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
            </div>
            <p className="text-gray-600 text-sm mt-1">{quiz.topics}</p>
          </div>
          <button
            onClick={() => onNavigate('ai-generator')}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
          >
            Exit
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Progress</div>
            <div className="text-2xl font-bold text-gray-900">
              {currentIndex + 1} / {quiz.questions.length}
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Time</div>
            <div className="text-2xl font-bold text-gray-900">{formatTime(timeElapsed)}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Accuracy</div>
            <div className="text-2xl font-bold text-gray-900">{accuracy}%</div>
          </div>
        </div>

        <div className="mt-6 bg-gray-100 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="mb-8">
          <div className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 text-sm font-medium rounded-full mb-4">
            AI-Generated • Question {currentIndex + 1}
          </div>
          <h2 className="text-xl font-medium text-gray-900 leading-relaxed">
            {currentQuestion.question_text}
          </h2>
        </div>

        <div className="space-y-3">
          {options.map((option) => {
            const isSelected = selectedAnswer === option.key;
            const isCorrect = option.key === currentQuestion.correct_answer;
            const showResult = showExplanation;

            let className = 'w-full p-5 rounded-xl border-2 text-left transition-all ';
            if (!showResult) {
              className += isSelected
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 bg-white';
            } else if (isCorrect) {
              className += 'border-emerald-500 bg-emerald-50';
            } else if (isSelected && !isCorrect) {
              className += 'border-rose-500 bg-rose-50';
            } else {
              className += 'border-gray-200 bg-gray-50';
            }

            return (
              <button
                key={option.key}
                onClick={() => handleAnswerSelect(option.key)}
                disabled={showExplanation}
                className={className}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold flex-shrink-0 ${
                      showResult && isCorrect
                        ? 'bg-emerald-500 text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-rose-500 text-white'
                        : isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {option.key.toUpperCase()}
                  </div>
                  <span className="text-gray-900 flex-1">{option.text}</span>
                  {showResult && isCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  )}
                  {showResult && isSelected && !isCorrect && (
                    <XCircle className="w-6 h-6 text-rose-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-6 p-6 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Explanation</h3>
                <p className="text-gray-700 leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between items-center">
          {!showExplanation ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                selectedAnswer
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>Submit Answer</span>
            </button>
          ) : isComplete ? (
            <div className="flex space-x-4 w-full">
              <button
                onClick={handleRestart}
                className="flex-1 px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 transition-all flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Try Again</span>
              </button>
              <button
                onClick={() => onNavigate('ai-generator')}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Generate New Quiz</span>
                <Sparkles className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <span>Next Question</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {isComplete && (
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 text-white text-center">
          <Award className="w-16 h-16 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-blue-100 text-lg mb-6">
            You answered {correctAnswers} out of {quiz.questions.length} questions correctly
          </p>
          <div className="inline-block bg-white bg-opacity-20 rounded-xl px-8 py-4">
            <div className="text-5xl font-bold mb-1">{accuracy}%</div>
            <div className="text-blue-100">Accuracy on AI-Generated Quiz</div>
          </div>
        </div>
      )}
    </div>
  );
}
