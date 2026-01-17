const PlaceCard = ({ place }) => {
  const ratingLabel = Number.isFinite(place.rating)
    ? place.rating.toFixed(1)
    : 'N/A'
  const distanceLabel = Number.isFinite(place.distanceKm)
    ? `${place.distanceKm} km`
    : '--'
  const hoursLabel = place.openHours ?? 'Hours unavailable'
  const addressLabel = place.address ?? 'Address unavailable'
  const openStatus =
    place.openNow == null ? 'Hours unknown' : place.openNow ? 'Open now' : 'Closed'
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {place.name}
          </h4>
          <p className="mt-1 text-sm text-slate-500">{addressLabel}</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
          {distanceLabel}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <span className="flex items-center gap-1">
          <span className="text-base">★</span>
          {ratingLabel}
        </span>
        <span className="h-4 w-px bg-slate-200" />
        <span>{hoursLabel}</span>
        <span className="h-4 w-px bg-slate-200" />
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            place.openNow
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {openStatus}
        </span>
      </div>
    </article>
  )
}

export default PlaceCard
