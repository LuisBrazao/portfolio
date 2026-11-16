import { Mail } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SocialLinks } from '@/components/social-links'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'

export function Contact() {
  return (
    <Section id="contact">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">Get in touch</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a project in mind, a role to talk about, or just want to say hi? My inbox is
          always open.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <a href={`mailto:${profile.email}`}>
            <Mail /> Say hello
          </a>
        </Button>
        <SocialLinks className="mt-6 flex items-center justify-center gap-1" />
      </div>
    </Section>
  )
}
