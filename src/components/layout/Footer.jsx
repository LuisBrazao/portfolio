import { SocialLinks } from '@/components/social-links'
import { profile, ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          © {year} {profile.name}. {t(ui.footer.rights)}
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
