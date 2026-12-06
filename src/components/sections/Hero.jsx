import { ArrowDown, FileText, MapPin } from 'lucide-react'
import { SocialLinks } from '@/components/social-links'
import { Button } from '@/components/ui/button'
import { profile, ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="scroll-mt-16 pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-muted-foreground">{t(ui.hero.greeting)}</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-medium sm:text-2xl">{t(profile.role)}</p>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{t(profile.tagline)}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" /> {t(profile.location)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href="#projects">
                {t(ui.hero.viewProjects)} <ArrowDown />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                <FileText /> {t(ui.hero.downloadCv)}
              </a>
            </Button>
            <SocialLinks className="flex items-center gap-1 sm:ml-2" />
          </div>
        </div>
      </div>
    </section>
  )
}
