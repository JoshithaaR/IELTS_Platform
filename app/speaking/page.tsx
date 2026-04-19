"use client";

import { useState, useEffect, useRef } from "react";
import AgentProcessing from "@/components/AgentProcessing";
import { EvaluationResult } from "@/types";
import { useProgress } from "@/lib/hooks/useProgress";
import { speakingPrompts } from "@/lib/data/speakingData";
import { Mic, MicOff, Square, Send, RefreshCcw, ChevronRight, CheckCircle2 } from "lucide-react";

export default function SpeakingModule() {
  const { saveEvaluation } = useProgress();
  const [promptObj, setPromptObj] = useState(speakingPrompts[0]);
  const [response, setResponse] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [interimResult, setInterimResult] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let finalTranscript = '';
          let tempInterim = '';

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              tempInterim += event.results[i][0].transcript;
            }
          }

          if (finalTranscript) {
            setResponse((prev) => prev + (prev.length > 0 && !prev.endsWith(' ') ? ' ' : '') + finalTranscript);
          }
          setInterimResult(tempInterim);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsRecording(false);
          setInterimResult('');
        };

        recognition.onend = () => {
          setIsRecording(false);
          setInterimResult('');
        };

        recognitionRef.current = recognition;
      }
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsRecording(true);
          setError(null);
        } catch (e) {
          console.error(e);
        }
      } else {
        alert("Speech Recognition is not supported in this browser. Please try Chrome, Edge, or Safari.");
      }
    }
  };

  useEffect(() => {
    shufflePrompt();
  }, []);

  const shufflePrompt = () => {
    const randomPrompt = speakingPrompts[Math.floor(Math.random() * speakingPrompts.length)];
    setPromptObj(randomPrompt);
    setResponse("");
    setResult(null);
    setError(null);
    setInterimResult("");
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleEvaluate = async () => {
    if (response.trim().split(" ").length < 10) {
      setError("Please provide a longer response (at least 10 words) for accurate evaluation.");
      return;
    }

    setIsEvaluating(true);
    setError(null);

    try {
      const res = await fetch("/api/speaking/eval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: promptObj.prompt, response }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Evaluation failed.");
      }

      const data: EvaluationResult = await res.json();
      setResult(data);
      
      saveEvaluation({
        type: 'speaking',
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
          <Mic className="text-primary" /> Speaking Examiner
        </h1>
        <p className="text-foreground/60 mt-2">Practice speaking tasks and get instant, multi-dimensional feedback.</p>
      </div>

      {!isEvaluating && !result && (
        <div className="flex-1 flex flex-col items-center justify-center -mt-8 gap-6 w-full max-w-3xl mx-auto">
          
          <div className="w-full glass-panel p-8 rounded-2xl border-primary/20 bg-surface/40 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <button 
                onClick={shufflePrompt}
                className="text-foreground/50 hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <RefreshCcw size={16} /> New Question
              </button>
            </div>
            
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <Mic size={32} className="text-primary" />
            </div>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">{promptObj.part}</span>
            <h2 className="text-xl font-bold mb-2">Examiner asks:</h2>
            <p className="text-lg leading-relaxed text-foreground/80 italic max-w-2xl whitespace-pre-wrap">"{promptObj.prompt}"</p>
          </div>

          <div className="w-full glass-panel p-6 rounded-2xl flex flex-col focus-within:ring-2 focus-within:ring-primary/50 transition-all relative">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-foreground/70 uppercase tracking-widest pl-1">Your Spoken Transcript</label>
              
              <button
                onClick={toggleRecording}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  isRecording 
                    ? "bg-red-500/20 text-red-500 hover:bg-red-500/30 animate-pulse" 
                    : "bg-surface text-foreground hover:bg-primary/10 hover:text-primary border border-border"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square size={14} className="fill-current" /> Stop Recording
                  </>
                ) : (
                  <>
                    <Mic size={14} /> Start Recording
                  </>
                )}
              </button>
            </div>
            
            <div className="relative w-full h-32">
              <textarea 
                className="w-full h-full bg-transparent outline-none resize-none placeholder:text-foreground/30 text-lg z-10 relative"
                placeholder="Click 'Start Recording' and speak your answer. You can also type here..."
                value={response}
                onChange={(e) => setResponse(e.target.value)}
              />
              {interimResult && (
                <div className="absolute inset-0 pointer-events-none text-lg text-foreground/40 p-0 whitespace-pre-wrap overflow-hidden">
                  <span className="opacity-0">{response}</span>
                  {response.length > 0 && !response.endsWith(' ') ? ' ' : ''}
                  <span className="bg-primary/10 text-foreground/50">{interimResult}</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4 mt-4">
              <button 
                onClick={handleEvaluate}
                className="flex-1 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                disabled={response.trim().split(" ").length < 10 || isRecording}
              >
                <CheckCircle2 size={20} /> Finish & Evaluate
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm bg-red-500/10 px-4 py-2 rounded-lg">{error}</p>}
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
            <div className="flex-1 grid grid-cols-3 gap-2">
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60">Fluency</span>
                <span className="font-bold text-lg">{result.examiner.fluency.split(" ")[0]}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60">Lexical</span>
                <span className="font-bold text-lg">{result.examiner.vocabulary.split(" ")[0]}</span>
              </div>
              <div className="bg-surface p-3 rounded-xl text-center border border-border">
                <span className="block text-xs text-foreground/60">Grammar</span>
                <span className="font-bold text-lg">{result.examiner.grammar.split(" ")[0]}</span>
              </div>
            </div>
          </div>

          {/* Feedback & Planner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2 text-primary border-b border-border pb-3">Feedback Agent</h3>
              <div>
                <h4 className="text-sm font-semibold text-foreground/70 mb-2">Biggest Blockers</h4>
                <p className="text-sm leading-relaxed bg-red-500/10 text-red-700 dark:text-red-400 p-3 rounded-lg">{result.feedback.bandBlockers}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground/70 mb-2">Mistakes to Fix</h4>
                <ul className="space-y-2">
                  {result.feedback.mistakes.map((m, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span> {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface p-4 rounded-xl border border-border mt-4">
                <h4 className="text-xs font-semibold text-primary uppercase mb-2">Target Band Rewrite</h4>
                <p className="text-sm italic text-foreground/80 leading-relaxed">"{result.feedback.improvedAnswer}"</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2 text-primary border-b border-border pb-3">Study Planner Agent</h3>
              <div>
                <h4 className="text-sm font-semibold text-foreground/70 mb-3">Your Custom Action Plan</h4>
                <div className="space-y-3">
                  {result.planner.sevenDayPlan.slice(0, 3).map((plan, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="bg-primary/20 text-primary w-6 h-6 rounded flex items-center justify-center shrink-0 text-xs font-bold">D{i+1}</div>
                      <p className="text-sm flex-1 pt-0.5">{plan}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-border">
                <h4 className="text-sm font-semibold text-foreground/70 mb-2">Practice Tasks</h4>
                <ul className="space-y-2">
                  {result.planner.practiceTasks.map((t, i) => (
                    <li key={i} className="text-sm flex gap-2 items-center text-foreground/80"><CheckCircle2 size={14} className="text-green-500" /> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
            
          </div>

          <div className="flex justify-center pt-6">
            <button
              onClick={shufflePrompt}
              className="bg-surface border border-border hover:border-primary px-8 py-3 rounded-xl font-medium transition-all group flex items-center gap-2"
            >
              Continue Practice <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
