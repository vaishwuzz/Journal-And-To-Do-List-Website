import { useState } from 'react'
import { BUCKET_COLORS, BUCKET_EMOJIS } from '../lib/buckets'

// Used both to create a bucket and to customise an existing one.
export default function BucketForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [emoji, setEmoji] = useState(initial?.emoji ?? BUCKET_EMOJIS[0])
  const [color, setColor] = useState(initial?.color ?? 'lilac')

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({ name: name.trim(), emoji, color })
  }

  return (
    <form className="card bucket-form" onSubmit={submit}>
      <input
        className="input"
        placeholder="Bucket name, like Work or Food"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <div className="bucket-form__label">Icon</div>
      <div className="emoji-row">
        {BUCKET_EMOJIS.map((em) => (
          <button
            type="button"
            key={em}
            className={`mood ${emoji === em ? 'is-active' : ''}`}
            onClick={() => setEmoji(em)}
            aria-pressed={emoji === em}
          >
            {em}
          </button>
        ))}
      </div>
      <div className="bucket-form__label">Colour</div>
      <div className="swatches">
        {Object.entries(BUCKET_COLORS).map(([key, hex]) => (
          <button
            type="button"
            key={key}
            className={`swatch ${color === key ? 'is-active' : ''}`}
            style={{ background: hex }}
            onClick={() => setColor(key)}
            aria-label={key}
            aria-pressed={color === key}
          />
        ))}
      </div>
      <div className="row row--end">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button className="btn" type="submit" disabled={!name.trim()}>{submitLabel}</button>
      </div>
    </form>
  )
}
