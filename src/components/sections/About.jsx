import { Section } from '@/components/layout/Section'
import { Badge } from '@/components/ui/badge'
import { profile, skills, ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

export function About() {
  const { t } = useLanguage()

  return (
    <Section id="about" title={t(ui.about.title)} className="bg-muted/40">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:col-span-3">
          {t(profile.bio).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="space-y-6 md:col-span-2">
          <h3 className="text-lg font-semibold">{t(ui.about.skills)}</h3>
          {skills.map((group) => (
            <div key={group.items[0]}>
              <p className="mb-2 text-sm font-medium text-muted-foreground">{t(group.category)}</p>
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
