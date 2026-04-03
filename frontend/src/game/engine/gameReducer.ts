import type { GameState, Id, QuestionBank } from "../types"
import { getQuestionAt, isLastQuestion, nextPointer } from "./selectors"

export type GameAction =
  | { type: "START" }
  | { type: "SELECT_OPTION"; optionId: Id }
  | { type: "SUBMIT" }
  | { type: "NEXT" }
  | { type: "RESTART" }

export function createInitialState(params: { lives: number }): GameState {
  return {
    screen: "home",
    levelIndex: 0,
    questionIndex: 0,
    phase: "answering",
    selectedOptionId: null,
    isCorrect: null,
    score: 0,
    lives: params.lives,
    answers: [],
    startedAt: null,
    finishedAt: null,
    result: null,
  }
}

export function createGameReducer(bank: QuestionBank) {
  return function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
      case "START": {
        return {
          ...createInitialState({ lives: bank.initialLives }),
          screen: "game",
          startedAt: Date.now(),
        }
      }
      case "RESTART": {
        return {
          ...createInitialState({ lives: bank.initialLives }),
          screen: "home",
        }
      }
      case "SELECT_OPTION": {
        if (state.screen !== "game") return state
        if (state.phase !== "answering") return state
        return { ...state, selectedOptionId: action.optionId }
      }
      case "SUBMIT": {
        if (state.screen !== "game") return state
        if (state.phase !== "answering") return state
        if (!state.selectedOptionId) return state

        const q = getQuestionAt(bank, { levelIndex: state.levelIndex, questionIndex: state.questionIndex })
        if (!q) return state

        const isCorrectNow = state.selectedOptionId === q.correctOptionId
        const earnedScore = isCorrectNow ? q.score : 0
        const nextLives = isCorrectNow ? state.lives : state.lives - 1
        const nextScore = state.score + earnedScore
        const answers = state.answers.concat([
          {
            questionId: q.id,
            selectedOptionId: state.selectedOptionId,
            isCorrect: isCorrectNow,
            earnedScore,
          },
        ])

        if (!isCorrectNow && nextLives <= 0) {
          return {
            ...state,
            phase: "revealed",
            isCorrect: false,
            score: nextScore,
            lives: 0,
            answers,
            screen: "result",
            result: "failed",
            finishedAt: Date.now(),
          }
        }

        return {
          ...state,
          phase: "revealed",
          isCorrect: isCorrectNow,
          score: nextScore,
          lives: nextLives,
          answers,
        }
      }
      case "NEXT": {
        if (state.screen !== "game") return state
        if (state.phase !== "revealed") return state

        if (isLastQuestion(bank, { levelIndex: state.levelIndex, questionIndex: state.questionIndex })) {
          return {
            ...state,
            screen: "result",
            result: "cleared",
            finishedAt: Date.now(),
          }
        }

        const next = nextPointer(bank, { levelIndex: state.levelIndex, questionIndex: state.questionIndex })
        if (!next) {
          return {
            ...state,
            screen: "result",
            result: "cleared",
            finishedAt: Date.now(),
          }
        }

        return {
          ...state,
          levelIndex: next.levelIndex,
          questionIndex: next.questionIndex,
          phase: "answering",
          selectedOptionId: null,
          isCorrect: null,
        }
      }
      default:
        return state
    }
  }
}
