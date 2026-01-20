const EmptyState = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] bg-white/80 px-6 py-12 text-center shadow-[0_24px_55px_-35px_rgba(15,23,42,0.45)] backdrop-blur">
      <div className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
        No results
      </div>
      <p className="mt-3 text-base font-semibold text-slate-900">
        {message}
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Try adjusting filters or picking another mood.
      </p>
    </div>
  )
}

export default EmptyState
