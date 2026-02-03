import { useMemo, useState } from 'react'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import FilterButton from '../components/FilterButton'
import StatCard from '../components/StatCard'
import FeatureCard from '../components/FeatureCard'
import QrCard from '../components/QrCard'
import NavBar from '../components/NavBar'
import { useGithubStats } from '../hooks/useGithubStats'
import {
  categories,
  deepDiveProject,
  featuredProjects,
  projectCategories,
  quickStats,
  stack,
} from '../services/projects'

const contactLinks = [
  {
    label: 'Email',
    value: 'nacorgarciadediego@gmail.com',
    href: 'mailto:nacorgarciadediego@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/NacorGarcia',
    href: 'https://github.com/NacorGarcia',
  },
  {
    label: 'GitHub Personal',
    value: 'github.com/Nacorg',
    href: 'https://github.com/Nacorg',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/nacor-garcía',
    href: 'https://www.linkedin.com/in/nacor-garc%C3%ADa',
  },
]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Todos') {
      return featuredProjects
    }
    return featuredProjects.filter(
      (project) => projectCategories[project.id] === activeCategory,
    )
  }, [activeCategory])

  const githubUsers = useMemo(() => ['NacorGarcia', 'Nacorg'], [])
  const { stats, loading, error } = useGithubStats(githubUsers)

  return (
    <div className="pb-20">
      <header className="mx-auto w-full max-w-6xl px-6 pt-10">
        <NavBar />
      </header>

      <section id="inicio" className="mx-auto w-full max-w-6xl px-6 pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="section-kicker">Frontend showcase</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-slate-900 text-balance">
              Interfaces claras, lógica sólida y foco en negocio.
            </h1>
            <p className="text-base md:text-lg text-slate-600 text-balance">
              Soy Nacor García, desarrollador frontend junior con mentalidad de producto.
              En 2 minutos quiero que veas cómo diseño, estructuro y explico una
              experiencia profesional.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="button-primary" href="#contacto">
                Contactar
              </a>
              <a
                className="button-ghost"
                href="/cv-nacor-garcia.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Descargar CV
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card animate-float rounded-[32px] p-6 shadow-soft">
            <div className="space-y-4 rounded-3xl bg-slate-900 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                About Me
              </p>
              <h2 className="text-2xl font-semibold">Diseño + desarrollo</h2>
              <p className="text-sm text-slate-300">
                Me enfoco en crear interfaces usables con código limpio. Priorizo la
                accesibilidad, la velocidad y la claridad visual.
              </p>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {quickStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section id="proyectos" kicker="Proyectos destacados" title="Trabajo que demuestra impacto">
        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </Section>

      <Section
        id="deep-dive"
        kicker="Proyecto técnico principal"
        title="Deep dive: DRS en Unity"
        className="bg-white/60"
      >
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">
                {deepDiveProject.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{deepDiveProject.subtitle}</p>
            </div>
            <p className="text-base text-slate-600">{deepDiveProject.summary}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <FeatureCard
                title="Retos"
                description={deepDiveProject.challenges.join(' ')}
              />
              <FeatureCard
                title="Soluciones"
                description={deepDiveProject.solutions.join(' ')}
              />
            </div>
            <div className="grid gap-3">
              {deepDiveProject.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {feature}
                </div>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <FeatureCard
                title="Controles clave"
                description={deepDiveProject.controls.join(' ')}
              />
              <FeatureCard
                title="Progresión"
                description={deepDiveProject.progression.join(' ')}
              />
            </div>
          </div>
          <div className="glass-card rounded-3xl p-6 shadow-soft">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Datos en tiempo real
            </p>
            <h4 className="mt-3 text-2xl font-semibold text-slate-900">
              GitHub combinado
            </h4>
            <div className="mt-6 space-y-4">
              {loading && (
                <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                  Cargando métricas...
                </div>
              )}
              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
                  No se han podido cargar los datos. Reintenta más tarde.
                </div>
              )}
              {stats && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <StatCard label="Repos públicos" value={stats.publicRepos} />
                  <StatCard label="Seguidores" value={stats.followers} />
                  <StatCard label="Siguiendo" value={stats.following} />
                  <StatCard
                    label="Última actualización"
                    value={stats.lastUpdate ? stats.lastUpdate.toISOString().slice(0, 10) : '—'}
                  />
                </div>
              )}
            </div>
            <div className="mt-6 rounded-2xl bg-slate-900 p-4 text-xs text-slate-300">
              Hook custom `useGithubStats` + estados `loading/error/success`
            </div>
          </div>
        </div>
      </Section>

      <Section id="contacto" kicker="Contacto" title="Listo para colaborar">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-base text-slate-600">
              Busco un equipo donde aportar claridad, código limpio y energía para
              aprender rápido. Aquí tienes mis enlaces clave.
            </p>
            <div className="grid gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>{link.label}</span>
                  <span className="text-slate-500">{link.value}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <QrCard
              image="/cv.png"
              title="Escanea mi CV"
              description="Acceso directo al CV en PDF"
            />
            <a
              href="/cv-nacor-garcia.pdf"
              target="_blank"
              rel="noreferrer"
              className="button-primary w-full justify-center"
            >
              Abrir CV en PDF
            </a>
          </div>
        </div>
      </Section>
    </div>
  )
}
