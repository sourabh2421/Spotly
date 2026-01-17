const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <span className="text-sm font-semibold text-slate-600">Sort by</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 focus:border-indigo-400 focus:outline-none"
      >
        <option value="nearest">Nearest first</option>
        <option value="rating">Highest rated</option>
      </select>
    </div>
  )
}

export default SortDropdown
