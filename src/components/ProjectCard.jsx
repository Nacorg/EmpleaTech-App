import Badge from './Badge'

export default function ProjectCard({ title, description, tags, highlight }) {
  return (
    <article className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 shadow-soft">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          <Badge label="Destacado" />
        </div>
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
      </div>
      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          {highlight}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
