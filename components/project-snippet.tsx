const entries = [
  { key: 'name', value: 'Customer Data Analysis' },
  { key: 'language', value: 'Python' },
  { key: 'focus', value: 'Retention patterns & trends' },
  { key: 'goal', value: 'Drivers of churn & loyalty' },
  { key: 'author', value: 'CS Student, Middlesex University' },
  { key: 'source', value: 'github.com/my-profile' },
]

export function ProjectSnippet() {
  return (
    <figure className="overflow-hidden rounded-lg bg-primary text-primary-foreground shadow-lg">
      <div className="flex items-center justify-between border-b border-primary-foreground/15 px-4 py-3">
        <span className="font-mono text-xs text-primary-foreground/70">project.py</span>
        <span className="font-mono text-xs text-accent">Python</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm">
        <code>
          <span className="text-accent">project</span>
          {' = {\n'}
          {entries.map((entry) => (
            <span key={entry.key}>
              {'    '}
              <span className="text-primary-foreground/70">{`"${entry.key}"`}</span>
              {': '}
              <span>{`"${entry.value}"`}</span>
              {',\n'}
            </span>
          ))}
          {'}'}
        </code>
      </pre>
      <figcaption className="sr-only">
        Project summary written as a Python dictionary.
      </figcaption>
    </figure>
  )
}
