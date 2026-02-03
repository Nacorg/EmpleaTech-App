export default function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`py-16 md:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-10 space-y-3">
          {kicker ? <p className="section-kicker">{kicker}</p> : null}
          {title ? <h2 className="section-title text-balance">{title}</h2> : null}
        </div>
        {children}
      </div>
    </section>
  )
}
