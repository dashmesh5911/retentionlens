import { ArrowUpRight } from 'lucide-react'
import { ProjectSnippet } from '@/components/project-snippet'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
      <div className="flex flex-col gap-6">
        <p className="font-mono text-sm text-muted-foreground">Python analysis project</p>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
          Customer Data Analysis
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          A Python analysis examining customer retention patterns and trends.
        </p>
        <div>
          <a
            href="https://github.com/my-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View on GitHub
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <ProjectSnippet />
    </section>
  )
}
