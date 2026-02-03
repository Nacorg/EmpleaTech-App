const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Deep Dive', href: '#deep-dive' },
  { label: 'Contacto', href: '#contacto' },
]

export default function NavBar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Showcase</p>
        <p className="text-lg font-semibold text-slate-900">Nacor García</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
