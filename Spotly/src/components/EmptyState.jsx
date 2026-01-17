const EmptyState = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
      <div className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-500">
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
