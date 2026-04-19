"use client";

import { useState, useEffect } from "react";
import AgentProcessing from "@/components/AgentProcessing";
import { EvaluationResult } from "@/types";
import { useProgress } from "@/lib/hooks/useProgress";
import { PenLine, RefreshCcw, Send } from "lucide-react";
import { writingPrompts } from "@/lib/data/writingData";

export default function WritingModule() {
  const { saveEvaluation } = useProgress();
  const [promptObj, setPromptObj] = useState(writingPrompts[0]);
  const [essay, setEssay] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    shufflePrompt();
  }, []);

  const shufflePrompt = () => {
    const randomPrompt = writingPrompts[Math.floor(Math.random() * writingPrompts.length)];
    setPromptObj(randomPrompt);
    setEssay("");
    setResult(null);
    setError(null);
  };

  const currentWordCount = essay.trim().split(/\s+/).filter(w => w.length > 0).length;

  const handleEvaluate = async () => {
    if (currentWordCount < 30) {
      setError("Essay is too short to evaluate accurately.");
      return;
    }

    setIsEvaluating(true);
    setError(null);

    try {
      const res = await fetch("/api/writing/eval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: promptObj.prompt, essay }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Evaluation failed.");
      }

      const data: EvaluationResult = await res.json();
      setResult(data);
      
      saveEvaluation({
        type: 'writing',
        input: promptObj.prompt.substring(0, 50) + "...",
        score: data.examiner.bandScore,
        evaluation: data
      });

    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 animate-fade-in flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
          <PenLine className="text-primary" /> Writing Scorer
        </h1>
        <p className="text-foreground/60 mt-2">Submit your essay for multi-agent analysis and grading.</p>
      </div>

      {!isEvaluating && !result && (
        <div className="flex-1 flex flex-col items-center justify-center -mt-8 gap-6 w-full max-w-4xl mx-auto">
          
          <div className="w-full glass-panel p-6 rounded-2xl border-primary/20 bg-surface/40 relative">
            <button 
              onClick={shufflePrompt}
              className="absolute top-4 right-4 text-foreground/50 hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <RefreshCcw size={16} /> Shuffle Prompt
            </button>
            <div className="mb-2 flex items-center gap-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{promptObj.task}</span>
              {promptObj.type && <span className="bg-surface text-foreground/70 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{promptObj.type}</span>}
            </div>
            <p className="text-[15px] leading-relaxed font-medium mt-3 pb-2 text-foreground/90 whitespace-pre-wrap">{promptObj.prompt}</p>
          </div>

          <div className="w-full glass-panel p-6 rounded-2xl flex flex-col relative focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <textarea 
              className="w-full h-80 bg-transparent outline-none resize-none placeholder:text-foreground/30 text-lg leading-relaxed"
              placeholder="Start writing your response here..."
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
            />
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className={`text-sm font-medium ${currentWordCount < 150 ? 'text-orange-500' : 'text-green-500'}`}>
                {currentWordCount} words
              </div>
              <button 
                onClick={handleEvaluate}
                className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-primary/20"
                disabled={currentWordCount < 10}
              >
                Analyze Essay <Send size={16} />
              </button>
            </div>
          </div>
          {error && <div className="text-red-500 text-center font-medium bg-red-500/10 p-3 rounded-xl">{error}</div>}
        </div>
      )}

      {isEvaluating && (
        <div className="flex-1 flex items-center justify-center">
          <AgentProcessing />
        </div>
      )}

      {result && !isEvaluating && (
        <div className="space-y-6 animate-slide-up pb-12">
          {/* Main Score Header */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-primary/30">
            <div className="text-center md:text-left">
              <span className="text-primary font-bold tracking-wide uppercase text-sm">Overall Band</span>
              <div className="text-6xl font-black mt-1">{result.examiner.bandScore}</div>
            </div>
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60 font-medium">Task Response</span>
                <span className="font-bold text-lg">{result.examiner.fluency?.split(" ")[0] || "N/A"}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60 font-medium">Coherence</span>
                <span className="font-bold text-lg">{result.examiner.coherence?.split(" ")[0] || "N/A"}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60 font-medium">Lexical Resource</span>
                <span className="font-bold text-lg">{result.examiner.vocabulary?.split(" ")[0] || "N/A"}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60 font-medium">Grammar</span>
                <span className="font-bold text-lg">{result.examiner.grammar?.split(" ")[0] || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Feedback Section Full Width */}
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <h3 className="font-bold text-xl flex items-center gap-2 text-primary border-b border-border pb-3">Feedback Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-foreground/70 mb-3">Key Weaknesses</h4>
                <ul className="space-y-2">
                  {result.feedback.weaknesses.map((w, i) => (
                    <li key={i} className="text-sm flex items-start gap-2 bg-red-500/5 p-2 rounded-lg">
                      <span className="text-red-500 mt-0.5 font-bold">×</span> {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground/70 mb-3">Grammar & Vocab Mistakes</h4>
                <ul className="space-y-2">
                  {result.feedback.mistakes.map((m, i) => (
                    <li key={i} className="text-sm flex items-start gap-2 bg-orange-500/5 p-2 rounded-lg">
                      <span className="text-orange-500 mt-0.5 font-bold">•</span> {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-surface p-5 rounded-xl border border-border mt-4">
              <h4 className="text-sm font-bold text-primary mb-3">Ideal Target Response</h4>
              <p className="text-[15px] italic text-foreground/80 leading-relaxed">"{result.feedback.improvedAnswer}"</p>
            </div>
          </div>

          <div className="flex justify-center pt-6">
            <button
              onClick={() => {setResult(null); setEssay("");}}
              className="bg-surface border border-border hover:border-primary px-8 py-3 rounded-xl font-medium transition-all group flex items-center gap-2"
            >
              Analyze Another Essay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
