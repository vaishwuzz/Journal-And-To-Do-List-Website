import { useState } from 'react'
import BucketForm from './BucketForm'
import { BUCKET_COLORS } from '../lib/buckets'

const FILTERS = { all: () => true, active: (t) => !t.done, done: (t) => t.done }

export default function BucketView({ bucket, todos, onBack, onUpdateBucket, onDeleteBucket, onAdd, onToggle, onRemove, onClearDone }) {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(false)

  const add = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }

  const visible = todos.filter(FILTERS[filter])
  const left = todos.filter((t) => !t.done).length

  return (
    <section className="page" style={{ '--bucket': BUCKET_COLORS[bucket.color] }}>
      <button className="back-btn" onClick={onBack}>← All buckets</button>

      {editing ? (
        <BucketForm
          initial={bucket}
          submitLabel="Save bucket"
          onSubmit={(values) => { onUpdateBucket(values); setEditing(false) }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <header className="page__header bucket-header">
          <span className="bucket-header__emoji">{bucket.emoji}</span>
          <div>
            <h1 className="holo">{bucket.name}</h1>
            <p className="page__subtitle">{left} {left === 1 ? 'thing' : 'things'} left to do</p>
          </div>
          <div className="row">
            <button className="btn btn--ghost btn--sm" onClick={() => setEditing(true)}>Customise</button>
            <button className="btn btn--ghost btn--sm btn--danger" onClick={onDeleteBucket}>Delete</button>
          </div>
        </header>
      )}

      <form className="card todo-form" onSubmit={add}>
        <input
          className="input"
          placeholder={`Add to ${bucket.name}…`}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit" disabled={!text.trim()}>Add</button>
      </form>

      <div className="card todo-list">
        <div className="filters">
          {Object.keys(FILTERS).map((f) => (
            <button key={f} className={`chip ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
          {todos.some((t) => t.done) && (
            <button className="link-btn" onClick={onClearDone}>Clear completed</button>
          )}
        </div>

        {visible.length === 0 && <p className="empty">Nothing here 🌿</p>}
        <ul>
          {visible.map((t) => (
            <li key={t.id} className={`todo ${t.done ? 'is-done' : ''}`}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => onToggle(t.id)} />
                <span className="todo__check" aria-hidden="true" />
                <span className="todo__text">{t.text}</span>
              </label>
              <button className="icon-btn" onClick={() => onRemove(t.id)} aria-label="Delete task">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
