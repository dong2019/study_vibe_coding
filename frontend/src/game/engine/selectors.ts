import type { Id, QuestionBank, QuizQuestion } from "../types"

export function getTotalQuestions(bank: QuestionBank): number {
  return bank.levels.reduce((acc, lv) => acc + lv.questionIds.length, 0)
}

export function getQuestionIdAt(bank: QuestionBank, params: { levelIndex: number; questionIndex: number }): Id | null {
  const level = bank.levels[params.levelIndex]
  if (!level) return null
  return level.questionIds[params.questionIndex] ?? null
}

export function getQuestionAt(
  bank: QuestionBank,
  params: { levelIndex: number; questionIndex: number },
): QuizQuestion | null {
  const qid = getQuestionIdAt(bank, params)
  if (!qid) return null
  return bank.questionsById[qid] ?? null
}

export function isLastQuestion(bank: QuestionBank, params: { levelIndex: number; questionIndex: number }): boolean {
  const level = bank.levels[params.levelIndex]
  if (!level) return true
  const isLastInLevel = params.questionIndex >= level.questionIds.length - 1
  const isLastLevel = params.levelIndex >= bank.levels.length - 1
  return isLastLevel && isLastInLevel
}

export function nextPointer(
  bank: QuestionBank,
  params: { levelIndex: number; questionIndex: number },
): { levelIndex: number; questionIndex: number } | null {
  const level = bank.levels[params.levelIndex]
  if (!level) return null
  const nextQ = params.questionIndex + 1
  if (nextQ < level.questionIds.length) return { levelIndex: params.levelIndex, questionIndex: nextQ }
  const nextL = params.levelIndex + 1
  const level2 = bank.levels[nextL]
  if (!level2 || level2.questionIds.length === 0) return null
  return { levelIndex: nextL, questionIndex: 0 }
}
