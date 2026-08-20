import { MASSAGES, type MassageType } from "./data"

export function scoreMassage(massage: MassageType, selectedTags: string[]): number {
  if (selectedTags.length === 0) return 0
  let score = 0
  for (const tag of selectedTags) {
    if (massage.tags.some((t) => t === tag)) score++
  }
  return score
}

export function recommend(answers: Record<string, string>): MassageType[] {
  const tags: string[] = []

  if (answers.goal === "relax") tags.push("расслабление", "стресс", "спокойствие")
  if (answers.goal === "tension") tags.push("напряжение", "зажимы", "спина")
  if (answers.goal === "recover") tags.push("восстановление", "спорт", "нагрузки")
  if (answers.goal === "skin") tags.push("лицо", "овал", "кожа", "фигура")

  if (answers.zone === "back") tags.push("спина", "напряжение", "зажимы")
  if (answers.zone === "full") tags.push("тело", "расслабление", "тонус", "восстановление")
  if (answers.zone === "face") tags.push("лицо", "овал", "контур")
  if (answers.zone === "target") tags.push("фигура", "коррекция", "кожа")

  const scored = MASSAGES.map((m) => ({ massage: m, score: scoreMassage(m, tags) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)

  const top = scored.slice(0, 3)

  if (top.length === 0) {
    return [MASSAGES[0], MASSAGES[2]]
  }

  if (top.length === 1) {
    const second = MASSAGES.find((m) => m.id !== top[0].massage.id && m.tags.some((t) => tags.includes(t)))
    if (second) return [top[0].massage, second]
    return [top[0].massage]
  }

  return top.map((s) => s.massage)
}