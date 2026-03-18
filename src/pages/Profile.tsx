import { useState } from 'react';
import { User, Target, Calendar, Clock, Award, BookOpen, TrendingUp } from 'lucide-react';

export function Profile() {
  const [profile] = useState({
    name: 'NEET Aspirant',
    email: 'student@example.com',
    targetDate: '2025-05-05',
    dailyGoal: 120,
    joinedDate: '2024-01-15',
  });

  const achievements = [
    { icon: Award, title: '7-Day Streak', description: 'Study for 7 consecutive days', unlocked: true },
    { icon: Target, title: 'Goal Crusher', description: 'Reach daily goal 30 times', unlocked: true },
    { icon: BookOpen, title: 'Topic Master', description: 'Complete 10 topics with 90%+', unlocked: true },
    { icon: TrendingUp, title: 'Rising Star', description: 'Improve accuracy by 20%', unlocked: false },
  ];

  const stats = [
    { label: 'Study Streak', value: '7 days', icon: Award, color: 'from-rose-500 to-pink-500' },
    { label: 'Total Study Time', value: '87 hours', icon: Clock, color: 'from-blue-500 to-cyan-500' },
    { label: 'Topics Completed', value: '12 / 90', icon: BookOpen, color: 'from-emerald-500 to-teal-500' },
    { label: 'Overall Accuracy', value: '78%', icon: Target, color: 'from-orange-500 to-amber-500' },
  ];

  const daysUntilExam = Math.ceil(
    (new Date(profile.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Your Profile</h1>
        <p className="text-gray-600 mt-1">Manage your account and track achievements</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{profile.name}</h2>
              <p className="text-gray-600 mb-4">{profile.email}</p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Joined on</span>
                  <span className="font-medium text-gray-900">
                    {new Date(profile.joinedDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Target className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Target exam date</span>
                  <span className="font-medium text-gray-900">
                    {new Date(profile.targetDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Daily goal</span>
                  <span className="font-medium text-gray-900">{profile.dailyGoal} minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white shadow-lg">
          <Calendar className="w-12 h-12 mb-4 opacity-90" />
          <div className="text-5xl font-bold mb-2">{daysUntilExam}</div>
          <div className="text-blue-100 text-lg">days until NEET</div>
          <div className="mt-6 pt-6 border-t border-blue-400">
            <div className="text-sm text-blue-100">Stay focused and keep studying!</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Achievements</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className={`p-6 rounded-xl border-2 transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-blue-600 to-cyan-600'
                        : 'bg-gray-300'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                    {achievement.unlocked && (
                      <div className="mt-2 text-xs font-medium text-blue-600">Unlocked!</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Settings</h3>
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">Daily Goal</div>
              <div className="text-sm text-gray-600">Set your daily study target</div>
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium">
              <option value="60">60 minutes</option>
              <option value="90">90 minutes</option>
              <option value="120" selected>120 minutes</option>
              <option value="180">180 minutes</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">Target Exam Date</div>
              <div className="text-sm text-gray-600">When is your NEET exam?</div>
            </div>
            <input
              type="date"
              value={profile.targetDate}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
