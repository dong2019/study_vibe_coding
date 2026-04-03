export function calcStars(params: {
  totalQuestions: number
  wrongCount: number
  livesLeft: number
}): 1 | 2 | 3 {
  const { totalQuestions, wrongCount, livesLeft } = params
  const accuracy = totalQuestions <= 0 ? 0 : (totalQuestions - wrongCount) / totalQuestions
  if (accuracy >= 0.9 && livesLeft >= 2) return 3
  if (accuracy >= 0.6) return 2
  return 1
}
