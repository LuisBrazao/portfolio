import { SocialLinks } from '@/components/social-links'
import { profile } from '@/data/portfolio'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
