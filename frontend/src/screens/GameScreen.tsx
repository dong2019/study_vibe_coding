import type { GameState, QuestionBank } from "../game/types"
import Button from "../ui/Button"
import Card from "../ui/Card"
import ProgressBar from "../ui/ProgressBar"
import { getQuestionAt, getTotalQuestions } from "../game/engine/selectors"

export default function GameScreen(props: {
  bank: QuestionBank
  state: GameState
  onSelect: (optionId: string) => void
  onSubmit: () => void
  onNext: () => void
}) {
  const { bank, state, onSelect, onSubmit, onNext } = props

  const q = getQuestionAt(bank, { levelIndex: state.levelIndex, questionIndex: state.questionIndex })
  const total = getTotalQuestions(bank)
  const done = state.answers.length
  const progressValue = Math.min(total, done)

  if (!q) {
    return (
      <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
        <Card title="题库异常">找不到当前题目。</Card>
      </div>
    )
  }

  const canSubmit = state.phase === "answering" && !!state.selectedOptionId
  const isRevealed = state.phase === "revealed"

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 800 }}>
          关卡 {state.levelIndex + 1}/{bank.levels.length}
        </div>
        <div style={{ display: "flex", gap: 10, color: "#111827" }}>
          <div>分数：{state.score}</div>
          <div>生命：{state.lives}</div>
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <ProgressBar value={progressValue} max={total} />
        <div style={{ marginTop: 6, fontSize: 12, color: "#6b7280" }}>
          进度：{progressValue}/{total}
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <Card title={`Q: ${q.prompt}`}>
          <div style={{ display: "grid", gap: 10 }}>
            {q.options.map((opt) => {
              const selected = state.selectedOptionId === opt.id
              const showCorrect = isRevealed && opt.id === q.correctOptionId
              const showWrong = isRevealed && selected && opt.id !== q.correctOptionId
              const borderColor = showCorrect ? "#16a34a" : showWrong ? "#dc2626" : selected ? "#111827" : "#e5e7eb"
              const background = selected ? "#f9fafb" : "#ffffff"

              return (
                <button
                  key={opt.id}
                  onClick={() => onSelect(opt.id)}
                  disabled={isRevealed}
                  style={{
                    textAlign: "left",
                    padding: "12px 12px",
                    borderRadius: 10,
                    border: `1px solid ${borderColor}`,
                    background,
                    cursor: isRevealed ? "not-allowed" : "pointer",
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{opt.id.toUpperCase()}</div>
                  <div>{opt.label}</div>
                </button>
              )
            })}
          </div>

          {isRevealed ? (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 900, color: state.isCorrect ? "#16a34a" : "#dc2626" }}>
                {state.isCorrect ? "正确" : "错误"}
              </div>
              {q.explanation ? <div style={{ marginTop: 6, color: "#374151" }}>{q.explanation}</div> : null}
            </div>
          ) : null}

          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {isRevealed ? (
              <Button onClick={onNext}>下一步</Button>
            ) : (
              <Button onClick={onSubmit} disabled={!canSubmit}>
                提交
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
