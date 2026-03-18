import { BookOpen, Target, TrendingUp, Award, Clock, Brain, Sparkles, FileText } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Personalized study recommendations based on your performance and learning patterns.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Goal Tracking',
      description: 'Set daily targets and monitor your progress towards NEET exam success.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Detailed insights into your strengths and areas that need improvement.',
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Clock,
      title: 'Smart Scheduling',
      description: 'Optimize your study time with intelligent session planning.',
      color: 'from-rose-500 to-pink-500',
    },
    {
      icon: FileText,
      title: 'Pre-Made Quizzes',
      description: 'Practice with carefully curated quizzes designed for NEET exam preparation.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Sparkles,
      title: 'AI Quiz Generator',
      description: 'Generate unlimited custom quizzes powered by intelligent AI algorithms.',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  const stats = [
    { label: 'Practice Questions', value: '10,000+' },
    { label: 'Topics Covered', value: '90+' },
    { label: 'Study Hours', value: '500+' },
    { label: 'Success Rate', value: '95%' },
  ];

  return (
    <div className="space-y-12">
      <section className="text-center space-y-6 py-12">
        <div className="inline-block">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
          Master NEET with
          <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Intelligent Learning
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Your AI-powered companion for NEET preparation. Track progress, analyze performance,
          and achieve your medical school dreams with personalized study plans and AI-generated quizzes.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all"
          >
            Start Learning
          </button>
          <button
            onClick={() => onNavigate('ai-generator')}
            className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all flex items-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Try AI Generator</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-12 text-center text-white shadow-xl">
        <Award className="w-16 h-16 mx-auto mb-6 opacity-90" />
        <h2 className="text-3xl font-bold mb-4">
          Ready to Ace Your NEET Exam?
        </h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of students who have transformed their preparation
          with our AI-powered intelligent tutoring system.
        </p>
        <button
          onClick={() => onNavigate('dashboard')}
          className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all inline-flex items-center space-x-2"
        >
          <span>Get Started Today</span>
          <Target className="w-5 h-5" />
        </button>
      </section>
    </div>
  );
}
