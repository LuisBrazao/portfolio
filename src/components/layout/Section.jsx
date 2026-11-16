// Shared wrapper: consistent spacing, and scroll-mt-16 so anchor jumps
// land below the sticky navbar (h-16) instead of under it.
export function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-16 py-20 ${className}`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {title && <h2 className="mb-8 text-3xl font-bold tracking-tight">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
