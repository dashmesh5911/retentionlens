export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="font-mono text-sm font-medium text-primary">customer_data_analysis</span>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            <li>
              <a href="#about" className="transition-colors hover:text-primary">
                About
              </a>
            </li>
            <li>
              <a href="#source" className="transition-colors hover:text-primary">
                Source
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
