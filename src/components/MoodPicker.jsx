export const MOODS = ['😊', '😌', '🥰', '😐', '😔', '😤']

export default function MoodPicker({ value, onChange }) {
  return (
    <div className="moods" role="radiogroup" aria-label="Mood">
      {MOODS.map((m) => (
        <button
          type="button"
          key={m}
          className={`mood ${value === m ? 'is-active' : ''}`}
          onClick={() => onChange(m)}
          aria-pressed={value === m}
        >
          {m}
        </button>
      ))}
    </div>
  )
}
