/*
  # Add AI-Generated Quiz Tables

  1. New Tables
    - ai_quizzes: Store AI-generated quizzes created by users
    - ai_quiz_questions: Questions in AI-generated quizzes
    - ai_quiz_attempts: User attempts on AI-generated quizzes
    - ai_quiz_responses: Individual question responses in AI quiz attempts

  2. Differences from Pre-made Quizzes
    - AI quizzes are generated dynamically based on topics and difficulty
    - Stored separately from pre-made questions
    - Tracks which LLM generated the quiz and with what parameters
    - Allows users to regenerate or modify quizzes

  3. Security
    - Enable RLS on all tables
    - Users can only access their own AI quizzes and attempts
*/

CREATE TABLE IF NOT EXISTS ai_quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  subject_id uuid REFERENCES subjects(id) ON DELETE CASCADE,
  topics text[] DEFAULT '{}',
  difficulty text DEFAULT 'medium',
  num_questions integer DEFAULT 10,
  generated_at timestamptz DEFAULT now(),
  llm_model text DEFAULT 'gpt-4',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ai_quizzes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own AI quizzes"
  ON ai_quizzes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI quizzes"
  ON ai_quizzes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own AI quizzes"
  ON ai_quizzes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own AI quizzes"
  ON ai_quizzes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- AI Quiz Questions table
CREATE TABLE IF NOT EXISTS ai_quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id uuid REFERENCES ai_quizzes(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  option_a text NOT NULL,
  option_b text NOT NULL,
  option_c text NOT NULL,
  option_d text NOT NULL,
  correct_answer text NOT NULL,
  explanation text DEFAULT '',
  difficulty text DEFAULT 'medium',
  question_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_quiz_questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view questions in own quizzes"
  ON ai_quiz_questions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM ai_quizzes
      WHERE ai_quizzes.id = ai_quiz_questions.quiz_id
      AND ai_quizzes.user_id = auth.uid()
    )
  );

-- AI Quiz Attempts table
CREATE TABLE IF NOT EXISTS ai_quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  quiz_id uuid REFERENCES ai_quizzes(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  duration_seconds integer DEFAULT 0,
  questions_attempted integer DEFAULT 0,
  questions_correct integer DEFAULT 0,
  accuracy_percentage integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_quiz_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own AI quiz attempts"
  ON ai_quiz_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own AI quiz attempts"
  ON ai_quiz_attempts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own AI quiz attempts"
  ON ai_quiz_attempts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- AI Quiz Responses table
CREATE TABLE IF NOT EXISTS ai_quiz_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id uuid REFERENCES ai_quiz_attempts(id) ON DELETE CASCADE,
  question_id uuid REFERENCES ai_quiz_questions(id) ON DELETE CASCADE,
  selected_answer text NOT NULL,
  is_correct boolean DEFAULT false,
  time_taken_seconds integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_quiz_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own quiz responses"
  ON ai_quiz_responses FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM ai_quiz_attempts
      WHERE ai_quiz_attempts.id = ai_quiz_responses.attempt_id
      AND ai_quiz_attempts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own quiz responses"
  ON ai_quiz_responses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM ai_quiz_attempts
      WHERE ai_quiz_attempts.id = ai_quiz_responses.attempt_id
      AND ai_quiz_attempts.user_id = auth.uid()
    )
  );

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_ai_quizzes_user_id ON ai_quizzes(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_quiz_questions_quiz_id ON ai_quiz_questions(quiz_id);
CREATE INDEX IF NOT EXISTS idx_ai_quiz_attempts_user_id ON ai_quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_quiz_attempts_quiz_id ON ai_quiz_attempts(quiz_id);
CREATE INDEX IF NOT EXISTS idx_ai_quiz_responses_attempt_id ON ai_quiz_responses(attempt_id);
