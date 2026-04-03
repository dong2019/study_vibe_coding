export type Id = string

export type QuizOption = {
  id: Id
  label: string
}

export type QuizQuestion = {
  id: Id
  levelId: Id
  prompt: string
  options: QuizOption[]
  correctOptionId: Id
  score: number
  explanation?: string | null
}

export type Level = {
  id: Id
  title: string
  description?: string | null
  questionIds: Id[]
}

export type QuestionBank = {
  initialLives: number
  levels: Level[]
  questionsById: Record<Id, QuizQuestion>
}

export type GameScreen = "home" | "game" | "result"
export type QuestionPhase = "answering" | "revealed"
export type GameResult = "cleared" | "failed"

export type AnswerRecord = {
  questionId: Id
  selectedOptionId: Id
  isCorrect: boolean
  earnedScore: number
}

export type GameState = {
  screen: GameScreen
  levelIndex: number
  questionIndex: number
  phase: QuestionPhase
  selectedOptionId: Id | null
  isCorrect: boolean | null
  score: number
  lives: number
  answers: AnswerRecord[]
  startedAt: number | null
  finishedAt: number | null
  result: GameResult | null
}
