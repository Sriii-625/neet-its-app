import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface QuizQuestion {
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation: string;
}

interface GenerateQuizRequest {
  prompt: string;
  num_questions: number;
  difficulty: string;
}

// Mock LLM implementation - Replace with actual LLM API call
function generateMockQuestions(
  topics: string,
  difficulty: string,
  numQuestions: number
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  const questionTemplates = {
    easy: [
      {
        question_text: `Which of the following is a characteristic of {topic} in NEET syllabus?`,
        options: ["Option A is correct", "Option B is incorrect", "Option C is incorrect", "Option D is incorrect"],
        correctIndex: 0,
      },
    ],
    medium: [
      {
        question_text: `In {topic}, when considering NEET requirements, what is the primary factor?`,
        options: ["Factor A", "Factor B", "Factor C is primary", "Factor D"],
        correctIndex: 2,
      },
    ],
    hard: [
      {
        question_text: `Apply your knowledge of {topic} to solve this complex NEET-level problem...?`,
        options: ["Simple answer A", "Complex but wrong B", "Partially correct C", "Correct but requires analysis D"],
        correctIndex: 3,
      },
    ],
  };

  const templates = questionTemplates[difficulty as keyof typeof questionTemplates] || questionTemplates.medium;

  for (let i = 0; i < numQuestions; i++) {
    const template = templates[i % templates.length];
    const question = {
      question_text: template.question_text.replace("{topic}", topics),
      option_a: template.options[0],
      option_b: template.options[1],
      option_c: template.options[2],
      option_d: template.options[3],
      correct_answer: ["a", "b", "c", "d"][template.correctIndex],
      explanation: `This is a ${difficulty} level question about ${topics}. The correct answer is ${["a", "b", "c", "d"][template.correctIndex].toUpperCase()} because it represents the key concept tested in NEET examination.`,
    };
    questions.push(question);
  }

  return questions;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const body: GenerateQuizRequest = await req.json();
    const { prompt, num_questions, difficulty } = body;

    if (!prompt || !num_questions) {
      return new Response(
        JSON.stringify({ error: "Missing required parameters" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Extract topics from prompt
    const topicsMatch = prompt.match(/topics?: ([^.]+)/i);
    const topics = topicsMatch ? topicsMatch[1] : "General NEET Topics";

    // Generate mock questions
    const questions = generateMockQuestions(topics, difficulty, num_questions);

    const response = {
      success: true,
      questions,
      model: "mock-llm",
      timestamp: new Date().toISOString(),
    };

    return new Response(JSON.stringify(response), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to generate quiz",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
