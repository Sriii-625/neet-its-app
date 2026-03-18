import { useEffect, useState } from 'react';
import { Atom, FlaskConical, Dna, ChevronRight, Clock, BarChart2, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Subject, Topic } from '../types';

interface SubjectsProps {
  onNavigate: (page: string, data?: any) => void;
}

export function Subjects({ onNavigate }: SubjectsProps) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Record<string, Topic[]>>({});
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: subjectsData, error: subjectsError } = await supabase
        .from('subjects')
        .select('*')
        .order('name');

      if (subjectsError) throw subjectsError;

      const { data: topicsData, error: topicsError } = await supabase
        .from('topics')
        .select('*')
        .order('order_index');

      if (topicsError) throw topicsError;

      setSubjects(subjectsData || []);

      const topicsBySubject: Record<string, Topic[]> = {};
      (topicsData || []).forEach((topic: Topic) => {
        if (!topicsBySubject[topic.subject_id]) {
          topicsBySubject[topic.subject_id] = [];
        }
        topicsBySubject[topic.subject_id].push(topic);
      });
      setTopics(topicsBySubject);

      if (subjectsData && subjectsData.length > 0) {
        setSelectedSubject(subjectsData[0].id);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSubjectIcon = (name: string) => {
    switch (name) {
      case 'Physics':
        return Atom;
      case 'Chemistry':
        return FlaskConical;
      case 'Biology':
        return Dna;
      default:
        return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-emerald-100 text-emerald-700';
      case 'medium':
        return 'bg-orange-100 text-orange-700';
      case 'hard':
        return 'bg-rose-100 text-rose-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const selectedSubjectData = subjects.find((s) => s.id === selectedSubject);
  const selectedTopics = selectedSubject ? topics[selectedSubject] || [] : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading subjects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Study Subjects</h1>
        <p className="text-gray-600 mt-1">Choose a subject and start learning</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {subjects.map((subject) => {
          const Icon = getSubjectIcon(subject.name);
          const isSelected = selectedSubject === subject.id;
          const subjectTopics = topics[subject.id] || [];

          return (
            <button
              key={subject.id}
              onClick={() => setSelectedSubject(subject.id)}
              className={`bg-white rounded-2xl p-6 text-left shadow-sm border-2 transition-all ${
                isSelected
                  ? 'border-blue-600 shadow-lg'
                  : 'border-gray-100 hover:border-gray-300'
              }`}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: subject.color + '20' }}
              >
                <Icon className="w-7 h-7" style={{ color: subject.color }} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {subject.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {subject.description}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {subjectTopics.length} topics
                </span>
                {isSelected && (
                  <span className="text-blue-600 font-medium">Selected</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedSubjectData && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedSubjectData.name} Topics
                </h2>
                <p className="text-gray-600 mt-1">
                  {selectedTopics.length} topics available
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: selectedSubjectData.color + '20' }}
              >
                {(() => {
                  const Icon = getSubjectIcon(selectedSubjectData.name);
                  return <Icon className="w-6 h-6" style={{ color: selectedSubjectData.color }} />;
                })()}
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {selectedTopics.length === 0 ? (
              <div className="p-12 text-center">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No topics available yet</p>
              </div>
            ) : (
              selectedTopics.map((topic, index) => (
                <div
                  key={topic.id}
                  className="p-6 hover:bg-gray-50 transition-colors text-left group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-bold text-gray-400">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {topic.name}
                        </h3>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                            topic.difficulty_level
                          )}`}
                        >
                          {topic.difficulty_level}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {topic.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{topic.estimated_hours}h</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <BarChart2 className="w-4 h-4" />
                          <span>0% complete</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 ml-4" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
