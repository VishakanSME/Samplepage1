// Layout math for a 2–3 circle Venn centered on the 1920x1080 stage.
const CX = 960
const CY = 540

export function vennLayout(count) {
  const r = count >= 3 ? 230 : 250
  if (count <= 1) return [{ x: CX, y: CY, r }]
  if (count === 2) {
    const o = 150
    return [
      { x: CX - o, y: CY, r },
      { x: CX + o, y: CY, r },
    ]
  }
  // 3 circles in a triangle
  const o = 170
  return [
    { x: CX, y: CY - o + 40, r },
    { x: CX - o, y: CY + o - 70, r },
    { x: CX + o, y: CY + o - 70, r },
  ]
}
