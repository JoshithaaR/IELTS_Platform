"use client";

import { useState, useEffect } from "react";
import { listeningTests } from "@/lib/data/listeningData";
import { useProgress } from "@/lib/hooks/useProgress";
import { Headphones, CheckCircle2, ChevronRight, BrainCircuit, PlayCircle } from "lucide-react";
import AgentProcessing from "@/components/AgentProcessing";

export default function ListeningModule() {
  const { saveEvaluation } = useProgress();
  const [testIndex, setTestIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false); 

  const test = listeningTests[testIndex];

  // Stop audio on unmount or test change
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined") {
        window.speechSynthesis.cancel();
      }
    };
  }, [testIndex]);

  const toggleAudio = () => {
    if (typeof window === "undefined") return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      // Clean up the text a bit for reading (e.g., replace "Agent:" with a slight pause)
      const textToSpeak = test.transcript.replace(/([A-Z][a-z]+:)/g, ', ');
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.9; // Slightly slower for an IELTS feel
      
      utterance.onend = () => {
        setIsPlaying(false);
      };

      // Ensure any previous speech is stopped
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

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
          type: "Listening",
          passageOrTranscript: test.transcript, 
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
        type: 'listening',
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
    setTestIndex((prev) => (prev + 1) % listeningTests.length);
    setAnswers({});
    setResult(null);
    setIsPlaying(false);
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 animate-fade-in flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
          <Headphones className="text-primary" /> Listening Evaluator
        </h1>
        <p className="text-foreground/60 mt-2">Analyze the transcript and answer the audio-based questions.</p>
      </div>

      {isEvaluating && (
        <div className="flex-1 flex items-center justify-center">
          <AgentProcessing />
        </div>
      )}

      {!isEvaluating && !result && (
        <div className="flex flex-col gap-6 flex-1 w-full max-w-3xl mx-auto">
          
          <div className="glass-panel p-6 rounded-2xl flex flex-col border-primary/20">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
               <div>
                  <h2 className="text-lg font-bold">{test.title}</h2>
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest mt-1 block">Audio Transcript</span>
               </div>
               <button 
                  onClick={toggleAudio} 
                  className={`p-3 rounded-full transition-all ${isPlaying ? 'bg-primary/20 text-primary' : 'bg-surface hover:bg-primary/10'}`}
                  title={isPlaying ? "Stop Audio" : "Play Audio"}
               >
                  <PlayCircle size={28} className={isPlaying ? 'animate-pulse' : ''} />
               </button>
            </div>
            
            <div className={`overflow-y-auto max-h-[30vh] text-[15px] leading-relaxed space-y-4 whitespace-pre-wrap transition-all duration-500 ${isPlaying ? 'opacity-100 blur-none' : 'opacity-60 blur-[2px] select-none'}`}>
               {!isPlaying && <div className="absolute inset-0 z-10 flex items-center justify-center font-bold text-lg bg-background/20 rounded-xl cursor-pointer" onClick={toggleAudio}>Click Play to Start Audio</div>}
               {test.transcript}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex flex-col">
            <h2 className="text-xl font-bold mb-4 pb-2 border-b border-border">Questions ({Object.keys(answers).length}/{test.questions.length})</h2>
            
            <div className="space-y-6 pb-2">
              {test.questions.map((q, i) => (
                <div key={q.id} className="space-y-3">
                  <p className="font-medium text-[15px]"><span className="text-primary font-bold mr-2">{i+1}.</span>{q.question}</p>
                  
                  {q.type === "FILL" ? (
                    <input 
                      type="text" 
                      disabled={!isPlaying}
                      className="w-full bg-surface border border-border p-3 rounded-lg outline-none focus:border-primary transition-colors disabled:opacity-50"
                      placeholder="Type your answer..."
                      value={answers[q.id] || ""}
                      onChange={(e) => handleOptionChange(q.id, e.target.value)}
                    />
                  ) : (
                    <div className="flex flex-col gap-2 pl-6">
                      {q.options?.map(opt => (
                        <label key={opt} className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${isPlaying ? 'cursor-pointer hover:bg-surface' : 'opacity-50 cursor-not-allowed'}`}>
                          <input 
                            type="radio" 
                            disabled={!isPlaying}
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

            <div className="border-t border-border pt-4 mt-4">
              <button
                onClick={handleSubmit}
                disabled={!isPlaying || Object.keys(answers).length < test.questions.length}
                className="w-full bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
              >
                Submit Answers
              </button>
              {error && <p className="text-red-500 text-sm mt-3 text-center">{error}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Result Section (Same as Reading) */}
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
