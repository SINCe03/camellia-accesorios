// Parseo puro de la lista guardada en localStorage: tolera JSON inválido,
// valores que no son array e ids inexistentes o repetidos.
export function parseStoredIds(raw, validIds) {
  try {
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const valid = new Set(validIds)
    return [...new Set(parsed)].filter((id) => typeof id === 'string' && valid.has(id))
  } catch {
    return []
  }
}
