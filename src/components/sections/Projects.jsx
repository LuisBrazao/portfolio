import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/layout/Section'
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
import { projects } from '@/data/portfolio'

function ProjectImage({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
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

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.title} className="pt-0 transition-shadow hover:shadow-lg">
            <ProjectImage project={project} />
            <CardHeader>
              <CardTitle className="text-lg">{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </CardContent>
            <CardFooter className="gap-2 border-t py-3">
              {project.github && (
                <Button variant="ghost" size="sm" asChild>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <GithubIcon /> Code
                  </a>
                </Button>
              )}
              {project.live && (
                <Button variant="ghost" size="sm" asChild>
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight />
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  )
}
