const moods = [
  { key: 'Work', label: 'Work', helper: 'Focus-friendly spots' },
  { key: 'Date', label: 'Date', helper: 'Romantic ambiance' },
  { key: 'Quick Bite', label: 'Quick Bite', helper: 'Fast and tasty' },
  { key: 'Budget', label: 'Budget', helper: 'Great value picks' },
]

const MoodSelector = ({ selectedMood, onSelect }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
            Mood
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            What are you in the mood for?
          </h2>
        </div>
        <span className="hidden text-sm text-slate-400 md:inline">
          4 curated moods
        </span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {moods.map((mood) => {
          const isActive = selectedMood === mood.key
          return (
            <button
              key={mood.key}
              type="button"
              onClick={() => onSelect(mood.key)}
              className={`rounded-xl border px-4 py-4 text-left transition ${
                isActive
                  ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50'
              }`}
            >
              <p className="text-base font-semibold text-slate-900">
                {mood.label}
              </p>
              <p className="mt-1 text-sm text-slate-500">{mood.helper}</p>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default MoodSelector
