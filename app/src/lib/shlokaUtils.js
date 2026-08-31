// Shared helpers so every view (list, detail, chant) agrees on what counts
// as a "line" of a shloka, whether it's an ordinary hymn (lines[]) or a
// name-list stotra like the Sahasranamam (names[]).

export function getChantLines(shloka) {
  if (shloka.lines) {
    return shloka.lines.map((line) => ({ sa: line.sa, meaning: line.meaning }))
  }
  if (shloka.names) {
    return shloka.names.map((n) => ({ sa: n.n, meaning: n.m }))
  }
  return []
}

export function sortShlokas(shlokas) {
  return [...shlokas].sort((a, b) => a.order - b.order)
}

export function findShlokaIndex(sorted, id) {
  return sorted.findIndex((s) => s.id === id)
}
