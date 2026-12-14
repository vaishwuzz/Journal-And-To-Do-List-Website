// Decorative Y2K layer: drifting iridescent orbs, a holographic ring,
// a retro grid floor, twinkling sparkles and a light film grain.
const SPARKLES = [
  { top: '9%', left: '22%', size: 22, delay: 0 },
  { top: '18%', left: '78%', size: 14, delay: 1.2 },
  { top: '38%', left: '92%', size: 26, delay: 0.6 },
  { top: '62%', left: '12%', size: 16, delay: 2.1 },
  { top: '74%', left: '64%', size: 20, delay: 1.6 },
  { top: '30%', left: '48%', size: 10, delay: 2.6 },
  { top: '86%', left: '88%', size: 12, delay: 0.3 },
  { top: '50%', left: '30%', size: 9, delay: 3.1 },
]

const STAR = 'M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z'

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__orb bg__orb--1" />
      <div className="bg__orb bg__orb--2" />
      <div className="bg__orb bg__orb--3" />
      <div className="bg__orb bg__orb--4" />
      <div className="bg__ring" />
      <div className="bg__ring bg__ring--small" />
      <div className="bg__grid" />
      {SPARKLES.map((s, i) => (
        <svg
          key={i}
          className="bg__sparkle"
          viewBox="0 0 24 24"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        >
          <path d={STAR} />
        </svg>
      ))}
      <div className="bg__grain" />
    </div>
  )
}
