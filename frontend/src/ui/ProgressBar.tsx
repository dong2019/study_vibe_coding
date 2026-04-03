export default function ProgressBar(props: { value: number; max: number }) {
  const { value, max } = props
  const p = max <= 0 ? 0 : Math.max(0, Math.min(1, value / max))

  return (
    <div
      style={{
        height: 10,
        borderRadius: 999,
        background: "#e5e7eb",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${Math.round(p * 100)}%`,
          background: "#111827",
        }}
      />
    </div>
  )
}

