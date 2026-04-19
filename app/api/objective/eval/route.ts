import { NextRequest, NextResponse } from "next/server";
import openai from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    const { type, passageOrTranscript, questions, userAnswers } = await req.json();

    if (!questions || !userAnswers || questions.length === 0) {
      return NextResponse.json({ error: "Invalid data provided" }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Missing API_KEY in environment variables.");
    }

    // Identify wrong answers
    const wrongAnswers = questions.filter((q: any) => {
      const userAnswer = userAnswers[q.id]?.trim().toLowerCase();
      const correctAnswer = q.correctAnswer.trim().toLowerCase();
      return userAnswer !== correctAnswer;
    });

    const totalCorrect = questions.length - wrongAnswers.length;
    // Calculate basic IELTS objective score (simplified)
    const percentage = totalCorrect / questions.length;
    let score = "1.0";
    if (percentage === 1) score = "9.0";
    else if (percentage >= 0.8) score = "8.0";
    else if (percentage >= 0.7) score = "7.0";
    else if (percentage >= 0.6) score = "6.0";
    else if (percentage >= 0.5) score = "5.0";
    else if (percentage >= 0.3) score = "4.0";
    else score = "3.0";

    // If perfectly correct
    if (wrongAnswers.length === 0) {
      return NextResponse.json({
        score,
        totalCorrect,
        totalQuestions: questions.length,
        tutorAnalysis: {
          mistakeAnalysis: [],
          studyAdvice: ["Perfect score! Keep practicing to maintain this level of accuracy."]
        }
      });
    }

    // If mistakes exist, consult AI Tutor
    const systemPrompt = `You are a strict, highly analytical IELTS ${type} Tutor. The user took an objective test and got some questions wrong.
    
    You will receive the Passage/Transcript, the Questions they got wrong, their answer, and the correct answer.
    Your task is to return a strict JSON output explaining WHY their answer was wrong and where in the text the real answer was hidden.
    
    OUTPUT FORMAT (Strict JSON only):
    {
      "tutorAnalysis": {
        "mistakeAnalysis": [
          {
            "questionId": "ID",
            "explanation": "string explaining exactly why they were wrong and pointing to the quote in the text"
          }
        ],
        "studyAdvice": ["string of general advice based on these specific mistakes"]
      }
    }`;

    const userPrompt = `
      Passage/Transcript:
      ${passageOrTranscript}

      Mistakes made:
      ${JSON.stringify(wrongAnswers.map((q: any) => ({
        questionId: q.id,
        questionText: q.question,
        userAnswer: userAnswers[q.id] || "No answer",
        correctAnswer: q.correctAnswer
      })))}
    `;

    const completion = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 1500,
    });

    const resultText = completion.choices[0]?.message.content;
    
    if (!resultText) {
      throw new Error("No response from Groq API");
    }

    const aiFeedback = JSON.parse(resultText);

    return NextResponse.json({
      score,
      totalCorrect,
      totalQuestions: questions.length,
      tutorAnalysis: aiFeedback.tutorAnalysis
    });

  } catch (error: any) {
    console.error("Evaluation Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to evaluate via Groq API." }, 
      { status: 500 }
    );
  }
}
