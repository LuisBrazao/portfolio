import { Mail } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SocialLinks } from '@/components/social-links'
import { Button } from '@/components/ui/button'
import { profile, ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

export function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contact">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">{t(ui.contact.title)}</h2>
        <p className="mt-4 text-lg text-muted-foreground">{t(ui.contact.text)}</p>
        <Button size="lg" className="mt-8" asChild>
          <a href={`mailto:${profile.email}`}>
            <Mail /> {t(ui.contact.button)}
          </a>
        </Button>
        <SocialLinks className="mt-6 flex items-center justify-center gap-1" />
      </div>
    </Section>
  )
}
