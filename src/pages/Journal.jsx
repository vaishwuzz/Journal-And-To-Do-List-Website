import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import MoodPicker, { MOODS } from '../components/MoodPicker'
import JournalEntry, { formatDate } from '../components/JournalEntry'

export default function Journal() {
  const [entries, setEntries] = useLocalStorage('haven:journal', [])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [mood, setMood] = useState(MOODS[0])

  const add = (e) => {
    e.preventDefault()
    if (!body.trim()) return
    setEntries([
      { id: crypto.randomUUID(), title: title.trim(), body: body.trim(), mood, date: new Date().toISOString() },
      ...entries,
    ])
    setTitle('')
    setBody('')
  }

  const update = (updated) => setEntries(entries.map((x) => (x.id === updated.id ? updated : x)))
  const remove = (id) => {
    if (confirm('Delete this entry?')) setEntries(entries.filter((x) => x.id !== id))
  }

  return (
    <section className="page">
      <header className="page__header">
        <span className="eyebrow">✦ dear diary ✦</span>
        <h1 className="holo">Journal</h1>
        <p className="page__subtitle">{formatDate(new Date().toISOString())}</p>
      </header>

      <form className="card journal-form" onSubmit={add}>
        <input
          className="input"
          placeholder="Give today a title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="input textarea"
          placeholder="How was your day?"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
        />
        <div className="journal-form__footer">
          <MoodPicker value={mood} onChange={setMood} />
          <button className="btn" type="submit" disabled={!body.trim()}>Save entry</button>
        </div>
      </form>

      <div className="entries">
        {entries.length === 0 && <p className="empty">No entries yet — your first one is waiting ✨</p>}
        {entries.map((entry) => (
          <JournalEntry key={entry.id} entry={entry} onSave={update} onDelete={() => remove(entry.id)} />
        ))}
      </div>
    </section>
  )
}
