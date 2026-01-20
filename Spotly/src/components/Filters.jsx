const Filters = ({
  minRating,
  maxDistance,
  openNow,
  onMinRatingChange,
  onMaxDistanceChange,
  onOpenNowChange,
}) => {
  return (
    <section className="space-y-6 rounded-3xl bg-white/70 p-6 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)] backdrop-blur">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
          Filters
        </p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900">
          Refine results
        </h3>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Minimum rating</span>
          <span className="font-semibold text-slate-900">{minRating}+</span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          step="0.1"
          value={minRating}
          onChange={(event) => onMinRatingChange(Number(event.target.value))}
          className="h-2 w-full cursor-pointer accent-indigo-500"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Maximum distance</span>
          <span className="font-semibold text-slate-900">{maxDistance} km</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="0.5"
          value={maxDistance}
          onChange={(event) => onMaxDistanceChange(Number(event.target.value))}
          className="h-2 w-full cursor-pointer accent-indigo-500"
        />
      </div>

      <label className="flex items-center justify-between rounded-2xl bg-white px-3 py-3 text-sm text-slate-700 shadow-sm">
        <span>Open now</span>
        <input
          type="checkbox"
          checked={openNow}
          onChange={(event) => onOpenNowChange(event.target.checked)}
          className="h-4 w-4 accent-indigo-500"
        />
      </label>
    </section>
  )
}

export default Filters
