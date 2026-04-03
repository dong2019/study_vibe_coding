export type HighScore = {
  score: number
  updatedAt: number
}

const KEY = "level-quiz-game:high-score"

export function loadHighScore(): HighScore | null {
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as HighScore
  } catch {
    return null
  }
}

export function saveHighScore(next: HighScore): void {
  localStorage.setItem(KEY, JSON.stringify(next))
}

