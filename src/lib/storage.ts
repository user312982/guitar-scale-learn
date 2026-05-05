const STORAGE_KEY = "guitar-scale-learn";

export interface StorageData {
  favorites: string[];
  quizScores: { scaleId: string; score: number; date: string }[];
  practiceHistory: { scaleId: string; rootNote: string; date: string }[];
}

function getData(): StorageData {
  if (typeof window === "undefined") {
    return { favorites: [], quizScores: [], practiceHistory: [] };
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { favorites: [], quizScores: [], practiceHistory: [] };
  }
  try {
    return JSON.parse(raw);
  } catch {
    return { favorites: [], quizScores: [], practiceHistory: [] };
  }
}

function saveData(data: StorageData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getFavorites(): string[] {
  return getData().favorites;
}

export function toggleFavorite(scaleId: string): boolean {
  const data = getData();
  const idx = data.favorites.indexOf(scaleId);
  if (idx >= 0) {
    data.favorites.splice(idx, 1);
    saveData(data);
    return false;
  } else {
    data.favorites.push(scaleId);
    saveData(data);
    return true;
  }
}

export function isFavorite(scaleId: string): boolean {
  return getData().favorites.includes(scaleId);
}

export function addQuizScore(scaleId: string, score: number): void {
  const data = getData();
  data.quizScores.push({ scaleId, score, date: new Date().toISOString() });
  saveData(data);
}

export function getQuizScores(): StorageData["quizScores"] {
  return getData().quizScores;
}

export function addPracticeHistory(scaleId: string, rootNote: string): void {
  const data = getData();
  data.practiceHistory.push({ scaleId, rootNote, date: new Date().toISOString() });
  saveData(data);
}

export function getPracticeHistory(): StorageData["practiceHistory"] {
  return getData().practiceHistory;
}
