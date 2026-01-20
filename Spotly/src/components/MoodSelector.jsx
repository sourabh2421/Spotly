const moods = [
  { key: 'Work', label: 'Work', helper: 'Focus-friendly spots', icon: '🧠' },
  { key: 'Date', label: 'Date', helper: 'Romantic ambiance', icon: '✨' },
  { key: 'Quick Bite', label: 'Quick Bite', helper: 'Fast and tasty', icon: '⚡' },
  { key: 'Budget', label: 'Budget', helper: 'Great value picks', icon: '💸' },
]

const MoodSelector = ({ selectedMood, onSelect }) => {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-indigo-500">
            Step 1
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            Choose your vibe
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Pick a mood and we’ll line up matching places nearby.
          </p>
        </div>
        <span className="hidden rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 shadow-sm md:inline">
          4 moods
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {moods.map((mood) => {
          const isActive = selectedMood === mood.key
          return (
            <button
              key={mood.key}
              type="button"
              onClick={() => onSelect(mood.key)}
              className={`rounded-[28px] px-5 py-5 text-left transition ${
                isActive
                  ? 'bg-gradient-to-br from-indigo-500/15 via-sky-100/70 to-emerald-100/40 shadow-xl shadow-indigo-200/40 ring-2 ring-indigo-200/60'
                  : 'bg-white/80 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.4)] hover:-translate-y-0.5 hover:shadow-[0_24px_40px_-26px_rgba(79,70,229,0.35)]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{mood.icon}</span>
                <p className="text-lg font-semibold text-slate-900">
                  {mood.label}
                </p>
              </div>
              <p className="mt-1 text-sm text-slate-500">{mood.helper}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default MoodSelector
