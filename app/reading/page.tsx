"use client";

import { useState } from "react";
import { readingTests, ObjectiveQuestion } from "@/lib/data/readingData";
import { useProgress } from "@/lib/hooks/useProgress";
import { BookOpen, CheckCircle2, ChevronRight, XCircle, BrainCircuit } from "lucide-react";
import AgentProcessing from "@/components/AgentProcessing";

export default function ReadingModule() {
  const { saveEvaluation } = useProgress();
  const [testIndex, setTestIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const test = readingTests[testIndex];

  const handleOptionChange = (qId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < test.questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    setIsEvaluating(true);
    setError(null);

    try {
      const res = await fetch("/api/objective/eval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          type: "Reading",
          passageOrTranscript: test.passage, 
          questions: test.questions,
          userAnswers: answers 
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Evaluation failed.");
      }

      const data = await res.json();
      setResult(data);
      
      saveEvaluation({
        type: 'reading',
        input: test.title,
        score: data.score,
        objectiveEvaluation: data
      });

    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const loadNext = () => {
    setTestIndex((prev) => (prev + 1) % readingTests.length);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8 animate-fade-in flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
          <BookOpen className="text-primary" /> Reading Evaluator
        </h1>
        <p className="text-foreground/60 mt-2">Read the passage and answer the questions. The AI Tutor will analyze any mistakes.</p>
      </div>

      {isEvaluating && (
        <div className="flex-1 flex items-center justify-center">
          <AgentProcessing />
        </div>
      )}

      {!isEvaluating && !result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
          {/* Passage Side */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col max-h-[70vh] overflow-hidden">
            <h2 className="text-xl font-bold mb-4 pb-2 border-b border-border">{test.title}</h2>
            <div className="overflow-y-auto pr-4 text-[15px] leading-relaxed text-foreground/80 space-y-4 whitespace-pre-wrap">
              {test.passage}
            </div>
          </div>

          {/* Question Side */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col max-h-[70vh] overflow-hidden">
            <h2 className="text-xl font-bold mb-4 pb-2 border-b border-border">Questions ({Object.keys(answers).length}/{test.questions.length})</h2>
            
            <div className="overflow-y-auto pr-4 space-y-8 pb-8">
              {test.questions.map((q, i) => (
                <div key={q.id} className="space-y-3">
                  <p className="font-medium text-[15px]"><span className="text-primary font-bold mr-2">{i+1}.</span>{q.question}</p>
                  
                  {q.type === "FILL" ? (
                    <input 
                      type="text" 
                      className="w-full bg-surface border border-border p-3 rounded-lg outline-none focus:border-primary transition-colors"
                      placeholder="Type your answer..."
                      value={answers[q.id] || ""}
                      onChange={(e) => handleOptionChange(q.id, e.target.value)}
                    />
                  ) : (
                    <div className="flex flex-col gap-2 pl-6">
                      {q.options?.map(opt => (
                        <label key={opt} className="flex items-center gap-3 cursor-pointer hover:bg-surface p-2 rounded-lg transition-colors">
                          <input 
                            type="radio" 
                            name={`q_${q.id}`} 
                            className="w-4 h-4 text-primary"
                            checked={answers[q.id] === opt}
                            onChange={() => handleOptionChange(q.id, opt)}
                          />
                          <span className="text-sm">{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 mt-auto">
              <button
                onClick={handleSubmit}
                className="w-full bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
              >
                Submit Answers
              </button>
              {error && <p className="text-red-500 text-sm mt-3 text-center">{error}</p>}
            </div>
          </div>
        </div>
      )}

      {result && !isEvaluating && (
         <div className="space-y-6 animate-slide-up pb-12 mt-4 max-w-4xl mx-auto w-full">
            <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-primary/30">
              <div className="text-center md:text-left">
                <span className="text-primary font-bold tracking-wide uppercase text-sm">Overall Band</span>
                <div className="text-6xl font-black mt-1">{result.score}</div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center">
                 <div className="bg-surface p-4 rounded-xl border border-border text-center">
                    <span className="block text-sm text-foreground/60 mb-1">Raw Score</span>
                    <span className="text-3xl font-bold">{result.totalCorrect} <span className="text-lg text-foreground/40">/ {result.totalQuestions}</span></span>
                 </div>
              </div>
            </div>

            {result.totalCorrect < result.totalQuestions && (
              <div className="glass-panel p-6 rounded-2xl space-y-6 border-orange-500/20 bg-orange-500/5">
                <h3 className="font-bold text-xl flex items-center gap-2 text-orange-500 border-b border-border pb-3">
                  <BrainCircuit /> AI Tutor Correction Analysis
                </h3>
                
                <div className="space-y-6">
                  {result.tutorAnalysis.mistakeAnalysis.map((ma: any, i: number) => {
                    const qConf = test.questions.find(q => q.id === ma.questionId);
                    return (
                      <div key={i} className="bg-background/50 p-4 rounded-xl border border-border">
                         <p className="font-semibold text-sm mb-2"><span className="text-red-500 font-black mr-2">Q:</span>{qConf?.question}</p>
                         <div className="flex gap-4 text-sm mb-3">
                            <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-md">Your Answer: {answers[ma.questionId] || "Blank"}</span>
                            <span className="bg-green-500/10 text-green-600 px-3 py-1 rounded-md flexitems-center gap-1"><CheckCircle2 size={16}/> Correct: {qConf?.correctAnswer}</span>
                         </div>
                         <p className="text-sm italic text-foreground/80 leading-relaxed border-l-2 border-primary pl-3">{ma.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex justify-center pt-6">
              <button
                onClick={loadNext}
                className="bg-surface border border-border hover:border-primary px-8 py-3 rounded-xl font-medium transition-all group flex items-center gap-2"
              >
                Next Practice Test <ChevronRight size={18} />
              </button>
            </div>
         </div>
      )}
    </div>
  );
}
