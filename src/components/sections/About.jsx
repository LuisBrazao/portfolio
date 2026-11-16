import { Section } from '@/components/layout/Section'
import { Badge } from '@/components/ui/badge'
import { profile, skills } from '@/data/portfolio'

export function About() {
  return (
    <Section id="about" title="About me" className="bg-muted/40">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:col-span-3">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="space-y-6 md:col-span-2">
          <h3 className="text-lg font-semibold">Skills</h3>
          {skills.map((group) => (
            <div key={group.category}>
              <p className="mb-2 text-sm font-medium text-muted-foreground">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
