import { Section } from '@/components/layout/Section'
import { experience } from '@/data/portfolio'

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-muted/40">
      <ol className="relative space-y-10 border-l pl-6 sm:pl-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            {/* Timeline dot, centred on the left border */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[calc(1.5rem+5px)] size-2.5 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2rem+5px)]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">
                {job.role} <span className="text-muted-foreground">· {job.company}</span>
              </h3>
              <p className="shrink-0 text-sm text-muted-foreground">{job.period}</p>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-foreground/40">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
