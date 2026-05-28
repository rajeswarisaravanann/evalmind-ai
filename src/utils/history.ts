import { Evaluation } from "../types";

const STORAGE_KEY = "evaluationHistory";

export function loadEvaluationHistory(): Evaluation[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEvaluationHistory(evaluation: Evaluation): Evaluation[] {
  const history = loadEvaluationHistory();
  const nextHistory = [evaluation, ...history];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  return nextHistory;
}

export function deleteEvaluationHistoryEntry(id: string): Evaluation[] {
  const history = loadEvaluationHistory();
  const nextHistory = history.filter((item) => item.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  return nextHistory;
}

export function clearEvaluationHistory(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
