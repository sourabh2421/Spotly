const Loader = () => {
  return (
    <div className="space-y-5">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-[28px] bg-white/80 p-6 shadow-[0_24px_55px_-35px_rgba(15,23,42,0.45)]"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="h-4 w-40 rounded bg-slate-200" />
              <div className="h-3 w-28 rounded bg-slate-100" />
            </div>
            <div className="h-6 w-16 rounded-full bg-slate-100" />
          </div>
          <div className="mt-4 flex gap-3">
            <div className="h-3 w-16 rounded bg-slate-100" />
            <div className="h-3 w-20 rounded bg-slate-100" />
            <div className="h-3 w-14 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  ) 
}

export default Loader
