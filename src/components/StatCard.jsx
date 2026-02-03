export default function StatCard({ label, value }) {
  return (
    <div className="glass-card rounded-2xl p-4 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  )
}
