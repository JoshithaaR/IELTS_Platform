"use client";

import { useState, useEffect } from "react";
import { HistoryItem, DashboardStats } from "@/types";

const STORAGE_KEY = "ielts_copilot_history";

export function useProgress() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveEvaluation = (item: Omit<HistoryItem, "id" | "date">) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    
    const newHistory = [newItem, ...history];
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    return newItem;
  };

  const getStats = (): DashboardStats => {
    // Default stats if no history
    if (history.length === 0) {
      return {
        targetBand: "7.0",
        estimatedBand: "N/A",
        weakestSkill: "N/A",
        history: [],
      };
    }

    // Very basic overall band calculation (average of last 3)
    const recentScores = history.slice(0, 3).map(h => parseFloat(h.score) || 0).filter(s => s > 0);
    const average = recentScores.length ? (recentScores.reduce((a, b) => a + b, 0) / recentScores.length).toFixed(1) : "N/A";

    const weakFallback = history[0]?.type === 'speaking' || history[0]?.type === 'writing' 
      ? history[0]?.evaluation?.feedback.weaknesses[0] 
      : history[0]?.objectiveEvaluation?.tutorAnalysis.studyAdvice[0];

    return {
      targetBand: "7.0", // Hardcoded target for MVP
      estimatedBand: average,
      weakestSkill: weakFallback || "Fluency", 
      history,
    };
  };

  return { history, isLoaded, saveEvaluation, getStats };
}
