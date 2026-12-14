import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import BucketForm from '../components/BucketForm'
import BucketView from '../components/BucketView'
import { BUCKET_COLORS } from '../lib/buckets'

export default function Todo() {
  const [buckets, setBuckets] = useLocalStorage('haven:buckets', [])
  const [todos, setTodos] = useLocalStorage('haven:todos', [])
  const [openId, setOpenId] = useState(null)
  const [creating, setCreating] = useState(false)

  const open = buckets.find((b) => b.id === openId)

  const createBucket = (values) => {
    setBuckets([...buckets, { id: crypto.randomUUID(), ...values }])
    setCreating(false)
  }

  if (open) {
    const bucketTodos = todos.filter((t) => t.bucketId === open.id)
    return (
      <BucketView
        bucket={open}
        todos={bucketTodos}
        onBack={() => setOpenId(null)}
        onUpdateBucket={(values) => setBuckets(buckets.map((b) => (b.id === open.id ? { ...b, ...values } : b)))}
        onDeleteBucket={() => {
          const n = bucketTodos.length
          if (!confirm(`Delete "${open.name}"${n ? ` and its ${n} task${n === 1 ? '' : 's'}` : ''}?`)) return
          setBuckets(buckets.filter((b) => b.id !== open.id))
          setTodos(todos.filter((t) => t.bucketId !== open.id))
          setOpenId(null)
        }}
        onAdd={(text) => setTodos([...todos, { id: crypto.randomUUID(), text, done: false, bucketId: open.id }])}
        onToggle={(id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))}
        onRemove={(id) => setTodos(todos.filter((t) => t.id !== id))}
        onClearDone={() => setTodos(todos.filter((t) => !(t.bucketId === open.id && t.done)))}
      />
    )
  }

  const totalLeft = todos.filter((t) => !t.done).length

  return (
    <section className="page">
      <header className="page__header">
        <span className="eyebrow">✦ get it done ✦</span>
        <h1 className="holo">To-Do</h1>
        <p className="page__subtitle">
          {buckets.length} {buckets.length === 1 ? 'bucket' : 'buckets'} · {totalLeft} {totalLeft === 1 ? 'thing' : 'things'} left
        </p>
      </header>

      {creating && (
        <BucketForm submitLabel="Create bucket" onSubmit={createBucket} onCancel={() => setCreating(false)} />
      )}

      <div className="bucket-grid">
        {buckets.map((b) => {
          const items = todos.filter((t) => t.bucketId === b.id)
          const done = items.filter((t) => t.done).length
          const pct = items.length ? Math.round((done / items.length) * 100) : 0
          return (
            <button
              key={b.id}
              className="bucket-card"
              style={{ '--bucket': BUCKET_COLORS[b.color] }}
              onClick={() => setOpenId(b.id)}
            >
              <span className="bucket-card__emoji">{b.emoji}</span>
              <span className="bucket-card__name">{b.name}</span>
              <span className="bucket-card__count">
                {items.length === 0 ? 'Empty' : `${done} of ${items.length} done`}
              </span>
              <span className="progress"><span style={{ width: `${pct}%` }} /></span>
            </button>
          )
        })}
        {!creating && (
          <button className="bucket-card bucket-card--new" onClick={() => setCreating(true)}>
            <span className="bucket-card__emoji">＋</span>
            <span className="bucket-card__name">New bucket</span>
            <span className="bucket-card__count">Work, food, gym…</span>
          </button>
        )}
      </div>
    </section>
  )
}
