export function Arrow({ angle = 0 }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
      aria-hidden="true"
    >
      <path
        d="M3 12h18m-8-8 8 8-8 8"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
    </svg>
  )
}

export function Stepper({ name, index, count, onChange }) {
  return (
    <div className="stepper">
      <button
        aria-label={'Previous ' + name}
        onClick={() => onChange((index + count - 1) % count, -1)}
      >
        <Arrow angle={180} />
      </button>
      <span className="counter">
        {String(index + 1).padStart(2, '0')}
        <span> / {String(count).padStart(2, '0')}</span>
      </span>
      <button
        aria-label={'Next ' + name}
        onClick={() => onChange((index + 1) % count, 1)}
      >
        <Arrow />
      </button>
    </div>
  )
}
