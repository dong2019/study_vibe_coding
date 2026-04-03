import type { ButtonHTMLAttributes, CSSProperties, PropsWithChildren } from "react"

type Props = PropsWithChildren<
  {
    variant?: "primary" | "ghost"
  } & ButtonHTMLAttributes<HTMLButtonElement>
>

export default function Button(props: Props) {
  const { variant = "primary", children, style, ...rest } = props
  const base: CSSProperties = {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    cursor: rest.disabled ? "not-allowed" : "pointer",
    fontWeight: 600,
  }

  const variants: Record<string, CSSProperties> = {
    primary: {
      background: rest.disabled ? "#9ca3af" : "#111827",
      color: "#ffffff",
      borderColor: rest.disabled ? "#9ca3af" : "#111827",
    },
    ghost: {
      background: "#ffffff",
      color: "#111827",
      borderColor: "#e5e7eb",
    },
  }

  return (
    <button
      {...rest}
      style={{
        ...base,
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  )
}
