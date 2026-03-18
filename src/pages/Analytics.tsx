import { TrendingUp, TrendingDown, Target, Award, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export function Analytics() {
  const performanceData = {
    overall: {
      accuracy: 78,
      totalQuestions: 1250,
      correctAnswers: 975,
      studyHours: 87,
      trend: '+5.2%',
    },
    subjects: [
      { name: 'Physics', accuracy: 72, questions: 420, color: '#3B82F6', trend: 'up' },
      { name: 'Chemistry', accuracy: 81, questions: 485, color: '#10B981', trend: 'up' },
      { name: 'Biology', accuracy: 82, questions: 345, color: '#EF4444', trend: 'down' },
    ],
    weakAreas: [
      { topic: 'Thermodynamics', subject: 'Physics', accuracy: 58, attempts: 45 },
      { topic: 'Organic Reactions', subject: 'Chemistry', accuracy: 62, attempts: 38 },
      { topic: 'Human Physiology', subject: 'Biology', accuracy: 65, attempts: 52 },
    ],
    strongAreas: [
      { topic: 'Genetics', subject: 'Biology', accuracy: 94, attempts: 62 },
      { topic: 'Electromagnetism', subject: 'Physics', accuracy: 91, attempts: 48 },
      { topic: 'Coordination Chemistry', subject: 'Chemistry', accuracy: 89, attempts: 55 },
    ],
  };

  const recentActivity = [
    { date: '2024-03-13', sessions: 3, minutes: 125, accuracy: 85 },
    { date: '2024-03-12', sessions: 2, minutes: 95, accuracy: 78 },
    { date: '2024-03-11', sessions: 4, minutes: 150, accuracy: 82 },
    { date: '2024-03-10', sessions: 2, minutes: 80, accuracy: 76 },
    { date: '2024-03-09', sessions: 3, minutes: 110, accuracy: 80 },
  ];

  const maxMinutes = Math.max(...recentActivity.map((a) => a.minutes));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Performance Analytics</h1>
        <p className="text-gray-600 mt-1">Detailed insights into your learning journey</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {performanceData.overall.accuracy}%
          </div>
          <div className="text-sm text-gray-600 mb-3">Overall Accuracy</div>
          <div className="flex items-center space-x-1 text-sm font-medium text-emerald-600">
            <TrendingUp className="w-4 h-4" />
            <span>{performanceData.overall.trend}</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {performanceData.overall.totalQuestions}
          </div>
          <div className="text-sm text-gray-600 mb-3">Questions Attempted</div>
          <div className="text-sm text-gray-500">
            {performanceData.overall.correctAnswers} correct
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {performanceData.overall.studyHours}h
          </div>
          <div className="text-sm text-gray-600 mb-3">Total Study Time</div>
          <div className="text-sm text-gray-500">Last 30 days</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-rose-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">12</div>
          <div className="text-sm text-gray-600 mb-3">Topics Mastered</div>
          <div className="text-sm text-gray-500">90+ total</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Subject Performance</h3>
          <div className="space-y-6">
            {performanceData.subjects.map((subject) => (
              <div key={subject.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-gray-900">{subject.name}</span>
                    {subject.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-rose-600" />
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">
                      {subject.accuracy}%
                    </div>
                    <div className="text-xs text-gray-500">
                      {subject.questions} questions
                    </div>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all"
                    style={{
                      width: `${subject.accuracy}%`,
                      backgroundColor: subject.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-end justify-between h-32 space-x-2">
              {recentActivity.map((activity) => (
                <div key={activity.date} className="flex-1 flex flex-col items-center space-y-2">
                  <div className="w-full bg-gray-100 rounded-t relative" style={{ height: '100%' }}>
                    <div
                      className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-cyan-500 rounded-t transition-all"
                      style={{ height: `${(activity.minutes / maxMinutes) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(activity.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">14</div>
                <div className="text-xs text-gray-600">Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">560m</div>
                <div className="text-xs text-gray-600">Study Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">80%</div>
                <div className="text-xs text-gray-600">Avg Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-rose-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Areas to Improve</h3>
          </div>
          <div className="space-y-4">
            {performanceData.weakAreas.map((area, index) => (
              <div
                key={index}
                className="p-4 bg-rose-50 rounded-lg border border-rose-100"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-gray-900">{area.topic}</div>
                    <div className="text-sm text-gray-600">{area.subject}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-rose-600">{area.accuracy}%</div>
                    <div className="text-xs text-gray-500">{area.attempts} attempts</div>
                  </div>
                </div>
                <div className="bg-white rounded-full h-2">
                  <div
                    className="bg-rose-500 h-2 rounded-full"
                    style={{ width: `${area.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Strong Areas</h3>
          </div>
          <div className="space-y-4">
            {performanceData.strongAreas.map((area, index) => (
              <div
                key={index}
                className="p-4 bg-emerald-50 rounded-lg border border-emerald-100"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-gray-900">{area.topic}</div>
                    <div className="text-sm text-gray-600">{area.subject}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-600">{area.accuracy}%</div>
                    <div className="text-xs text-gray-500">{area.attempts} attempts</div>
                  </div>
                </div>
                <div className="bg-white rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${area.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
