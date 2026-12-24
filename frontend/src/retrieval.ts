export type Passage = { source: string; text: string }
const stop = new Set('a an the and in at to of for that is are how my you what can do why does explain about this from with me tell using i which it please'.split(' '))
function tokens(s: string) {
  return new Set((s.toLowerCase().match(/[\p{L}\p{N}+#]+/gu) ?? []).filter(w => w.length > 1 && !stop.has(w)))
}

// Rank passages by distinct query terms, breaking ties with an exact phrase.
export function search(query: string, passages: Passage[]) {
  const words = [...tokens(query)]
  if (!words.length) return []
  return passages.map(p => {
    const body = tokens(p.text)
    const title = tokens(p.source)
    const score = words.reduce((n, w) => n + Number(body.has(w)) * 2 + Number(title.has(w)), 0)
    return { p, score: score + Number(p.text.toLowerCase().includes(query.trim().toLowerCase())) }
  }).filter(hit => hit.score >= 2).sort((a,b) => b.score - a.score).slice(0,3).map(hit => hit.p)
}
