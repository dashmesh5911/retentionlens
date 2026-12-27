const entries = [
  { key: 'name', value: 'Customer Data Analysis' },
  { key: 'language', value: 'Python' },
  { key: 'focus', value: 'Customer retention patterns and trends' },
  { key: 'goal', value: 'Identify key drivers of churn and loyalty' },
  { key: 'author', value: 'Computer Science Student, Middlesex University' },
  { key: 'source', value: 'github.com/my-profile' },
]

export function ProjectSnippet() {
  return (
    <figure className="overflow-hidden rounded-lg bg-primary text-primary-foreground shadow-lg">
      <div className="flex items-center justify-between border-b border-primary-foreground/15 px-4 py-3">
        <span className="font-mono text-xs text-primary-foreground/70">project.py</span>
        <span className="font-mono text-xs text-accent">Python</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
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
