import type { PropsWithChildren } from "react"

type Props = PropsWithChildren<{
  title?: string
}>

export default function Card(props: Props) {
  const { title, children } = props
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        background: "#ffffff",
      }}
    >
      {title ? (
        <div style={{ fontWeight: 800, marginBottom: 10, fontSize: 16 }}>{title}</div>
      ) : null}
      {children}
    </div>
  )
}

