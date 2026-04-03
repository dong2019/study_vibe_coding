import Button from "../ui/Button"
import Card from "../ui/Card"

export default function HomeScreen(props: { onStart: () => void; highScore?: number | null }) {
  const { onStart, highScore } = props

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <div style={{ fontSize: 28, fontWeight: 900, marginBottom: 14 }}>闯关问答</div>
      <div style={{ color: "#6b7280", marginBottom: 18 }}>开始挑战，逐关通关。</div>

      <Card title="玩法">
        <div style={{ display: "grid", gap: 8, color: "#111827" }}>
          <div>每题提交后立刻判定正误。</div>
          <div>答错扣 1 点生命值，生命值为 0 则失败。</div>
          <div>完成所有关卡即通关。</div>
          {typeof highScore === "number" ? <div>本地最高分：{highScore}</div> : null}
        </div>
      </Card>

      <div style={{ marginTop: 16 }}>
        <Button onClick={onStart}>开始</Button>
      </div>
    </div>
  )
}

