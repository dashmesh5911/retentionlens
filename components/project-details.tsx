import { ArrowUpRight } from 'lucide-react'

const details = [
  {
    id: 'about',
    label: 'What it is',
    body: 'A Python analysis examining customer retention patterns and trends.',
  },
  {
    id: 'why',
    label: 'Why it matters',
    body: 'Helps identify key drivers behind customer churn and loyalty.',
  },
  {
    id: 'author',
    label: 'Who made it',
    body: 'Computer Science Student at Middlesex University.',
  },
]

export function ProjectDetails() {
  return (
    <section aria-labelledby="details-heading" className="border-t bg-secondary">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-16 md:py-20">
        <h2 id="details-heading" className="text-2xl font-semibold tracking-tight text-primary">
          About the project
        </h2>
        <dl className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {details.map((item) => (
            <div key={item.id} id={item.id} className="flex flex-col gap-3 bg-card p-6">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {item.label}
              </dt>
              <dd className="text-pretty leading-relaxed text-card-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>

        <div
          id="source"
          className="flex flex-col gap-4 rounded-lg border bg-card p-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-col gap-1">
            <h3 className="font-medium text-primary">Where to see it or read more</h3>
            <p className="font-mono text-sm text-muted-foreground">github.com/my-profile</p>
          </div>
          <a
            href="https://github.com/my-profile"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:self-auto"
          >
            Open GitHub
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
