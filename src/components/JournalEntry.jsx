import { useState } from 'react'
import MoodPicker from './MoodPicker'

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

export default function JournalEntry({ entry, onSave, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(entry)

  const startEdit = () => {
    setDraft(entry)
    setEditing(true)
  }

  const save = (e) => {
    e.preventDefault()
    if (!draft.body.trim()) return
    onSave({ ...draft, title: draft.title.trim(), body: draft.body.trim(), editedAt: new Date().toISOString() })
    setEditing(false)
  }

  if (editing) {
    return (
      <form className="card entry entry--editing" onSubmit={save}>
        <input
          className="input"
          placeholder="Title (optional)"
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <textarea
          className="input textarea"
          rows={6}
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
          autoFocus
        />
        <div className="journal-form__footer">
          <MoodPicker value={draft.mood} onChange={(mood) => setDraft({ ...draft, mood })} />
          <div className="row">
            <button type="button" className="btn btn--ghost" onClick={() => setEditing(false)}>Cancel</button>
            <button className="btn" type="submit" disabled={!draft.body.trim()}>Save changes</button>
          </div>
        </div>
      </form>
    )
  }

  return (
    <article className="card entry">
      <div className="entry__head">
        <span className="entry__mood">{entry.mood}</span>
        <div>
          <h3>{entry.title || 'Untitled'}</h3>
          <time>
            {formatDate(entry.date)}
            {entry.editedAt && <span className="entry__edited"> · edited</span>}
          </time>
        </div>
        <div className="row">
          <button className="icon-btn" onClick={startEdit} aria-label="Edit entry" title="Edit">✎</button>
          <button className="icon-btn" onClick={onDelete} aria-label="Delete entry" title="Delete">✕</button>
        </div>
      </div>
      <p className="entry__body">{entry.body}</p>
    </article>
  )
}
