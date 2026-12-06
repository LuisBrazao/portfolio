import { ArrowUpRight, Smartphone } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { PhoneMockup } from '@/components/phone-mockup'
import { ProjectGallery } from '@/components/project-gallery'
import { GithubIcon } from '@/components/social-links'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { projects, ui } from '@/data/portfolio'
import { useLanguage } from '@/hooks/use-language'

// Card hover and keyboard-focus effects share these classes. "Active" means the card is hovered
// or its (stretched) gallery trigger has keyboard focus.
const cardActive = 'hover:shadow-xl has-[[data-slot=dialog-trigger]:focus-visible]:shadow-xl has-[[data-slot=dialog-trigger]:focus-visible]:ring-3 has-[[data-slot=dialog-trigger]:focus-visible]:ring-ring/50 motion-safe:hover:-translate-y-1 motion-safe:has-[[data-slot=dialog-trigger]:focus-visible]:-translate-y-1'
const phoneActive = 'motion-safe:group-hover/card:-translate-y-2 motion-safe:group-hover/card:-rotate-2 motion-safe:group-has-[[data-slot=dialog-trigger]:focus-visible]/card:-translate-y-2 motion-safe:group-has-[[data-slot=dialog-trigger]:focus-visible]/card:-rotate-2'
const pillActive = 'group-hover/card:opacity-100 group-hover/card:translate-y-0 group-has-[[data-slot=dialog-trigger]:focus-visible]/card:opacity-100 group-has-[[data-slot=dialog-trigger]:focus-visible]/card:translate-y-0'

function ProjectImage({ project }) {
  const { t } = useLanguage()

  if (project.image && project.screens) {
    // Mobile app: a small phone peeking up from the bottom of the cover.
    return (
      <div className="relative flex aspect-video w-full justify-center overflow-hidden bg-gradient-to-br from-muted via-accent to-muted pt-[6%]">
        <PhoneMockup
          className={`w-[34%] shrink-0 self-start shadow-xl transition-transform duration-300 ease-out ${phoneActive}`}
        >
          <img
            src={project.image}
            alt={`${t(ui.projects.screenshotOf)} ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </PhoneMockup>
        <span
          aria-hidden="true"
          className={`absolute right-3 bottom-3 flex translate-y-1 items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-md backdrop-blur transition duration-200 ${pillActive}`}
        >
          <Smartphone className="size-3.5" />
          {t(ui.projects.viewScreens)}
        </span>
      </div>
    )
  }

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${t(ui.projects.screenshotOf)} ${project.title}`}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
    )
  }

  // No screenshot yet: show a neutral placeholder with the project's initial.
  return (
    <div
      aria-hidden="true"
      className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-muted to-accent text-5xl font-bold text-muted-foreground"
    >
      {project.title.charAt(0)}
    </div>
  )
}

function ProjectCard({ project }) {
  const { t } = useLanguage()
  const hasGallery = Boolean(project.screens?.length)

  const card = (
    <Card
      className={`relative pt-0 transition duration-300 ease-out ${hasGallery ? `cursor-pointer ${cardActive}` : 'hover:shadow-lg'}`}
    >
      <ProjectImage project={project} />
      <CardHeader>
        <CardTitle className="text-lg">
          {hasGallery ? (
            // Stretched trigger: its ::after covers the whole card, so a click anywhere opens
            // the gallery without nesting the footer links inside a button.
            <DialogTrigger className="text-left outline-none after:absolute after:inset-0 after:rounded-xl">
              {project.title}
              <span className="sr-only"> · {t(ui.projects.viewScreens)}</span>
            </DialogTrigger>
          ) : (
            project.title
          )}
        </CardTitle>
        <CardDescription>{t(project.description)}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-wrap gap-2">
        {project.tags.map(t).map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </CardContent>
      {/* relative z-10 lifts the links above the stretched trigger so they stay clickable */}
      <CardFooter className="relative z-10 gap-2 border-t py-3">
        {project.github && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.github} target="_blank" rel="noreferrer">
              <GithubIcon /> {t(ui.projects.code)}
            </a>
          </Button>
        )}
        {project.live && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.live} target="_blank" rel="noreferrer">
              {t(ui.projects.liveDemo)} <ArrowUpRight />
            </a>
          </Button>
        )}
        {project.appStore && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.appStore} target="_blank" rel="noreferrer">
              App Store <ArrowUpRight />
            </a>
          </Button>
        )}
        {project.googlePlay && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.googlePlay} target="_blank" rel="noreferrer">
              Google Play <ArrowUpRight />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  )

  if (!hasGallery) return card

  return (
    <Dialog>
      {card}
      <DialogContent
        closeLabel={t(ui.projects.close)}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-3xl"
      >
        <DialogHeader>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{t(ui.projects.screensOf)}</DialogDescription>
        </DialogHeader>
        <ProjectGallery screens={project.screens} />
      </DialogContent>
    </Dialog>
  )
}

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" title={t(ui.projects.title)}>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
