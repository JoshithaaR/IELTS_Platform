"use client";

import { useEffect, useState } from "react";
import { Brain, Search, Pencil, Calendar } from "lucide-react";

export default function AgentProcessing() {
  const [step, setStep] = useState(0);

  const steps = [
    { text: "Examiner Agent analyzing response...", icon: Search },
    { text: "Feedback Agent finding weaknesses...", icon: Pencil },
    { text: "Study Planner mapping progression...", icon: Calendar },
    { text: "Synthesizing multi-agent consensus...", icon: Brain },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000); // changes every 2 seconds
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-6 animate-fade-in w-full max-w-md mx-auto">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse-slow"></div>
        <div className="bg-surface border border-border p-4 rounded-full relative z-10 animate-bounce">
          <Brain className="w-10 h-10 text-primary" />
        </div>
      </div>
      
      <div className="space-y-4 w-full">
        {steps.map((s, i) => {
          const isActive = i === step;
          const isDone = i < step;
          const Icon = s.icon;
          
          return (
            <div 
              key={i} 
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-500
                ${isActive ? "bg-surface border border-border shadow-sm transform scale-105" : "opacity-40"}
                ${isDone ? "opacity-70" : ""}
              `}
            >
              <div className={`p-2 rounded-full ${isActive ? "bg-primary/20 text-primary" : "bg-transparent text-foreground/50"}`}>
                <Icon size={18} />
              </div>
              <span className={`text-sm font-medium ${isActive ? "text-foreground" : "text-foreground/60"}`}>
                {s.text}
              </span>
              {isActive && (
                <span className="ml-auto w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
