import type { GameState, QuestionBank } from "../game/types"
import Button from "../ui/Button"
import Card from "../ui/Card"
import { calcStars } from "../game/engine/score"
import { getTotalQuestions } from "../game/engine/selectors"

function countWrong(state: GameState): number {
  return state.answers.reduce((acc, a) => acc + (a.isCorrect ? 0 : 1), 0)
}

export default function ResultScreen(props: {
  bank: QuestionBank
  state: GameState
  onRestart: () => void
  highScore?: number | null
}) {
  const { bank, state, onRestart, highScore } = props

  const totalQuestions = getTotalQuestions(bank)
  const wrongCount = countWrong(state)
  const stars = calcStars({ totalQuestions, wrongCount, livesLeft: state.lives })
  const durationMs =
    state.startedAt && state.finishedAt && state.finishedAt >= state.startedAt ? state.finishedAt - state.startedAt : null

  const title = state.result === "cleared" ? "通关" : "失败"
  const sub = state.result === "cleared" ? "再来一局冲更高分。" : "不服就再战。"

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <div style={{ fontSize: 28, fontWeight: 900, marginBottom: 14 }}>{title}</div>
      <div style={{ color: "#6b7280", marginBottom: 18 }}>{sub}</div>

      <Card title="结算">
        <div style={{ display: "grid", gap: 8 }}>
          <div>总分：{state.score}</div>
          <div>
            星级：{"★".repeat(stars)}
            {"☆".repeat(3 - stars)}
          </div>
          <div>
            正确：{totalQuestions - wrongCount}/{totalQuestions}
          </div>
          <div>剩余生命：{state.lives}</div>
          {typeof durationMs === "number" ? <div>用时：{Math.round(durationMs / 1000)}s</div> : null}
          {typeof highScore === "number" ? <div>本地最高分：{highScore}</div> : null}
        </div>
      </Card>

      <div style={{ marginTop: 16 }}>
        <Button onClick={onRestart}>重新开始</Button>
      </div>
    </div>
  )
}

