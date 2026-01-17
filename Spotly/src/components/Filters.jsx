const Filters = ({
  minRating,
  maxDistance,
  openNow,
  onMinRatingChange,
  onMaxDistanceChange,
  onOpenNowChange,
}) => {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Filters
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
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
          className="w-full accent-indigo-500"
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
          className="w-full accent-indigo-500"
        />
      </div>

      <label className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-sm text-slate-700">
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
