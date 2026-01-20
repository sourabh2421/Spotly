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
    <article className="group relative overflow-hidden rounded-[28px] bg-white/80 p-6 shadow-[0_24px_55px_-35px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-[0_32px_60px_-30px_rgba(79,70,229,0.35)]">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-300/60 via-sky-300/60 to-emerald-300/60 opacity-70" />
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
