export default function Badge({ label }) {
  return (
    <span className="rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
      {label}
    </span>
  )
}
