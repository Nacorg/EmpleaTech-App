export default function QrCard({ image, title, description }) {
  return (
    <div className="glass-card flex flex-col items-center gap-4 rounded-3xl p-6 text-center shadow-soft">
      <img
        src={image}
        alt="QR del CV"
        className="h-32 w-32 rounded-2xl border border-slate-200 bg-white p-3"
      />
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  )
}
