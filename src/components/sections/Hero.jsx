import { ArrowDown, FileText, MapPin } from 'lucide-react'
import { SocialLinks } from '@/components/social-links'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'

export function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-muted-foreground">Hi, I&apos;m</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-medium sm:text-2xl">{profile.role}</p>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{profile.tagline}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4" /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href="#projects">
                View projects <ArrowDown />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                <FileText /> Download CV
              </a>
            </Button>
            <SocialLinks className="flex items-center gap-1 sm:ml-2" />
          </div>
        </div>

        <Avatar className="size-32 sm:size-44 md:size-56">
          <AvatarImage src={profile.photo} alt={profile.name} />
          <AvatarFallback className="text-4xl font-semibold md:text-6xl">
            {profile.initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </section>
  )
}
