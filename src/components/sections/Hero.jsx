import { profile } from '@/data/portfolio'

export function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <p className="text-muted-foreground">Hi, I&apos;m</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-2 text-xl text-muted-foreground">{profile.role}</p>
        {/* Phase 4: avatar, tagline, CTA buttons, socials */}
      </div>
    </section>
  )
}
