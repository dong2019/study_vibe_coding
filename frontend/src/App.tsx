import { useEffect, useMemo, useReducer, useState } from "react"
import { fetchBank } from "./game/api"
import { createGameReducer, createInitialState } from "./game/engine/gameReducer"
import type { QuestionBank } from "./game/types"
import { localBank } from "./game/data/localBank"
import HomeScreen from "./screens/HomeScreen"
import GameScreen from "./screens/GameScreen"
import ResultScreen from "./screens/ResultScreen"
import { loadHighScore, saveHighScore } from "./utils/storage"

export default function App() {
  const [bank, setBank] = useState<QuestionBank | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    const ac = new AbortController()
    fetchBank(ac.signal)
      .then((b) => {
        setBank(b)
        setLoadError(null)
      })
      .catch((e) => {
        setBank(localBank)
        setLoadError(String(e?.message || e))
      })
    return () => ac.abort()
  }, [])

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6" }}>
      {bank ? <GameApp bank={bank} loadError={loadError} /> : <Loading />}
    </div>
  )
}

function Loading() {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <div style={{ fontSize: 16, color: "#6b7280" }}>加载中…</div>
    </div>
  )
}

function GameApp(props: { bank: QuestionBank; loadError: string | null }) {
  const { bank, loadError } = props
  const reducer = useMemo(() => createGameReducer(bank), [bank])
  const [state, dispatch] = useReducer(reducer, createInitialState({ lives: bank.initialLives }))

  const [highScore, setHighScore] = useState<number | null>(() => loadHighScore()?.score ?? null)

  useEffect(() => {
    if (state.screen !== "result") return
    const cur = loadHighScore()
    const prev = cur?.score ?? 0
    if (state.score > prev) {
      saveHighScore({ score: state.score, updatedAt: Date.now() })
      setHighScore(state.score)
    }
  }, [state.screen, state.score])

  if (state.screen === "home") {
    return (
      <div>
        {loadError ? (
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "12px 20px", color: "#b91c1c" }}>
            API 题库加载失败，已回退本地题库：{loadError}
          </div>
        ) : null}
        <HomeScreen onStart={() => dispatch({ type: "START" })} highScore={highScore} />
      </div>
    )
  }

  if (state.screen === "game") {
    return (
      <GameScreen
        bank={bank}
        state={state}
        onSelect={(optionId) => dispatch({ type: "SELECT_OPTION", optionId })}
        onSubmit={() => dispatch({ type: "SUBMIT" })}
        onNext={() => dispatch({ type: "NEXT" })}
      />
    )
  }

  return (
    <ResultScreen bank={bank} state={state} onRestart={() => dispatch({ type: "RESTART" })} highScore={highScore} />
  )
}
