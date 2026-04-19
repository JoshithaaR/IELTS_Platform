"use client";

import { useProgress } from "@/lib/hooks/useProgress";
import Link from "next/link";
import { Mic, PenLine, Target, TrendingUp, AlertTriangle, BookOpen, Headphones } from "lucide-react";

export default function Dashboard() {
  const { isLoaded, getStats } = useProgress();

  if (!isLoaded) {
    return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  }

  const stats = getStats();
  const hasHistory = stats.history.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 w-full animate-fade-in flex-1 flex flex-col">
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
        <p className="text-foreground/70">Your AI-powered IELTS journey continues.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between items-start gap-4">
          <div className="flex items-center gap-2 text-primary font-medium">
            <Target size={20} />
            <span>Target Band</span>
          </div>
          <div className="text-5xl font-black">{stats.targetBand}</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between items-start gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp size={100} />
          </div>
          <div className="flex items-center gap-2 text-primary font-medium relative z-10">
            <TrendingUp size={20} />
            <span>Current Estimate</span>
          </div>
          <div className="text-5xl font-black relative z-10">{stats.estimatedBand}</div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between items-start gap-4">
          <div className="flex items-center gap-2 text-primary font-medium">
            <AlertTriangle size={20} />
            <span>Priority Focus</span>
          </div>
          <div className="text-xl font-bold truncate w-full">{stats.weakestSkill}</div>
          <p className="text-sm text-foreground/60 w-full line-clamp-2">The Feedback Agent identified this as your main blocker.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold tracking-tight mb-4">Practice Modules</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
        <Link href="/speaking" className="glass-panel p-6 rounded-2xl flex flex-col hover:border-primary/50 hover:bg-surface/50 transition-all group">
          <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
            <Mic size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2 cursor-pointer">Speaking</h3>
          <p className="text-sm text-foreground/70 mb-4 flex-1">Adaptive mock interviews with instant band scoring and feedback.</p>
        </Link>
        <Link href="/writing" className="glass-panel p-6 rounded-2xl flex flex-col hover:border-primary/50 hover:bg-surface/50 transition-all group">
          <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
            <PenLine size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Writing</h3>
          <p className="text-sm text-foreground/70 mb-4 flex-1">Granular analysis on coherence, grammar, and task achievement.</p>
        </Link>
        <Link href="/reading" className="glass-panel p-6 rounded-2xl flex flex-col hover:border-primary/50 hover:bg-surface/50 transition-all group">
          <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
            <BookOpen size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2 cursor-pointer">Reading</h3>
          <p className="text-sm text-foreground/70 mb-4 flex-1">Academic reading passages heavily loaded with trick questions.</p>
        </Link>
        <Link href="/listening" className="glass-panel p-6 rounded-2xl flex flex-col hover:border-primary/50 hover:bg-surface/50 transition-all group">
          <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
            <Headphones size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Listening</h3>
          <p className="text-sm text-foreground/70 mb-4 flex-1">Transcript-based audio scenarios testing strict comprehension.</p>
        </Link>
      </div>

      {hasHistory && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight mb-4">Recent Tests</h2>
          <div className="flex flex-col gap-3">
            {stats.history.slice(0, 3).map((h) => (
              <div key={h.id} className="glass-panel p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-surface p-2 rounded-lg text-foreground/60 w-10 h-10 flex items-center justify-center">
                    {h.type === 'speaking' && <Mic size={20} />}
                    {h.type === 'writing' && <PenLine size={20} />}
                    {h.type === 'reading' && <BookOpen size={20} />}
                    {h.type === 'listening' && <Headphones size={20} />}
                  </div>
                  <div>
                    <h4 className="font-semibold capitalize">{h.type} Practice</h4>
                    <span className="text-xs text-foreground/50">{new Date(h.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-lg font-bold text-primary">Band {h.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
