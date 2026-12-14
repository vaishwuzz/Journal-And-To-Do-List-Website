const SECTIONS = [
  { id: 'journal', label: 'Journal', icon: '📖' },
  { id: 'todo', label: 'To-Do', icon: '✅' },
]

export default function Sidebar({ active, onSelect }) {
  return (
    <nav className="sidebar" aria-label="Sections">
      <div className="sidebar__brand">
        <span className="sidebar__logo">🌸</span>
        <span className="sidebar__label sidebar__title holo">My Haven</span>
      </div>
      <ul className="sidebar__list">
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <button
              className={`sidebar__item ${active === s.id ? 'is-active' : ''}`}
              onClick={() => onSelect(s.id)}
              title={s.label}
            >
              <span className="sidebar__icon">{s.icon}</span>
              <span className="sidebar__label">{s.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
