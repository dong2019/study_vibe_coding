import type { QuestionBank } from "./types"

export async function fetchBank(signal?: AbortSignal): Promise<QuestionBank> {
  const res = await fetch("/api/bank", { signal })
  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`fetch bank failed: ${res.status} ${text}`)
  }
  return (await res.json()) as QuestionBank
}

