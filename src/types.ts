export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  total_topics: number;
  created_at: string;
}

export interface Topic {
  id: string;
  subject_id: string;
  name: string;
  description: string;
  difficulty_level: string;
  estimated_hours: number;
  order_index: number;
  created_at: string;
}

export interface Question {
  id: string;
  topic_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation: string;
  difficulty: string;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  topic_id: string;
  completion_percentage: number;
  time_spent_minutes: number;
  questions_attempted: number;
  questions_correct: number;
  last_studied_at: string;
  mastery_level: string;
  created_at: string;
  updated_at: string;
}

export interface AIQuiz {
  id: string;
  user_id: string;
  title: string;
  description: string;
  subject_id: string;
  topics: string[];
  difficulty: string;
  num_questions: number;
  generated_at: string;
  llm_model: string;
  created_at: string;
  updated_at: string;
}

export interface AIQuizQuestion {
  id: string;
  quiz_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation: string;
  difficulty: string;
  question_index: number;
  created_at: string;
}

export interface AIQuizAttempt {
  id: string;
  user_id: string;
  quiz_id: string;
  started_at: string;
  ended_at?: string;
  duration_seconds: number;
  questions_attempted: number;
  questions_correct: number;
  accuracy_percentage: number;
  created_at: string;
}

export interface AIQuizResponse {
  id: string;
  attempt_id: string;
  question_id: string;
  selected_answer: string;
  is_correct: boolean;
  time_taken_seconds: number;
  created_at: string;
}
