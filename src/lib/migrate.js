// Runs once before the app renders. Moves to-dos saved before buckets
// existed into a "General" bucket so nothing is lost.
export function migrateStorage() {
  try {
    const todos = JSON.parse(localStorage.getItem('haven:todos') || '[]')
    if (!todos.some((t) => !t.bucketId)) return

    const buckets = JSON.parse(localStorage.getItem('haven:buckets') || '[]')
    let general = buckets.find((b) => b.name === 'General')
    if (!general) {
      general = { id: crypto.randomUUID(), name: 'General', emoji: '🌱', color: 'lilac' }
      buckets.push(general)
    }
    localStorage.setItem('haven:buckets', JSON.stringify(buckets))
    localStorage.setItem(
      'haven:todos',
      JSON.stringify(todos.map((t) => (t.bucketId ? t : { ...t, bucketId: general.id })))
    )
  } catch {
    /* corrupt storage: leave it alone */
  }
}
