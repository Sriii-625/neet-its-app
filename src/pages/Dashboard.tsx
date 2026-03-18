import { useEffect, useState } from 'react';
import { Target, Clock, TrendingUp, Award, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Subject } from '../types';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .order('name');

      if (error) throw error;
      setSubjects(data || []);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const todayStats = {
    studyTime: 45,
    targetTime: 120,
    questionsAttempted: 28,
    accuracy: 82,
  };

  const weeklyProgress = [
    { day: 'Mon', minutes: 90 },
    { day: 'Tue', minutes: 120 },
    { day: 'Wed', minutes: 75 },
    { day: 'Thu', minutes: 110 },
    { day: 'Fri', minutes: 95 },
    { day: 'Sat', minutes: 150 },
    { day: 'Sun', minutes: 45 },
  ];

  const maxMinutes = Math.max(...weeklyProgress.map((d) => d.minutes));

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your progress and stay on target</p>
        </div>
        <button
          onClick={() => onNavigate('subjects')}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
        >
          Start Studying
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Today</span>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{todayStats.studyTime}m</div>
            <div className="text-sm text-gray-600">of {todayStats.targetTime}m goal</div>
          </div>
          <div className="mt-4 bg-gray-100 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all"
              style={{ width: `${(todayStats.studyTime / todayStats.targetTime) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Questions</span>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{todayStats.questionsAttempted}</div>
            <div className="text-sm text-gray-600">attempted today</div>
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-600">+12 from yesterday</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Accuracy</span>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">{todayStats.accuracy}%</div>
            <div className="text-sm text-gray-600">success rate</div>
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-600">Above average</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-rose-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Streak</span>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-gray-900">7 days</div>
            <div className="text-sm text-gray-600">Keep it up!</div>
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <Award className="w-4 h-4 text-rose-600" />
            <span className="text-sm font-medium text-rose-600">New record</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Study Time</h3>
          <div className="flex items-end justify-between h-48 space-x-3">
            {weeklyProgress.map((day) => (
              <div key={day.day} className="flex-1 flex flex-col items-center space-y-2">
                <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '100%' }}>
                  <div
                    className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-cyan-500 rounded-t-lg transition-all"
                    style={{ height: `${(day.minutes / maxMinutes) * 100}%` }}
                  />
                </div>
                <div className="text-xs font-medium text-gray-600">{day.day}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
            <span className="text-gray-600">Total: 685 minutes</span>
            <span className="font-medium text-blue-600">Avg: 98 min/day</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Subject Progress</h3>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
                  <div className="h-8 bg-gray-100 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {subjects.map((subject, index) => {
                const progress = [72, 65, 58][index] || 60;
                return (
                  <div key={subject.id}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{subject.name}</span>
                      <span className="text-sm font-semibold text-gray-700">{progress}%</span>
                    </div>
                    <div className="bg-gray-100 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{
                          width: `${progress}%`,
                          background: subject.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1">AI Recommendation</h3>
            <p className="text-gray-700 mb-3">
              Based on your performance, we recommend focusing more on <strong>Organic Chemistry</strong> and
              <strong> Human Physiology</strong>. Try our <strong>AI Quiz Generator</strong> to create custom quizzes on these topics.
            </p>
            <button
              onClick={() => onNavigate('ai-generator')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center space-x-1"
            >
              <span>Generate targeted quizzes</span>
              <BookOpen className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
