import Link from 'next/link'
import { sections } from '@/lib/sections'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-base font-bold tracking-tight text-foreground">
          Learn Web Dev
        </Link>
        <nav aria-label="Learning sections">
          <ul className="flex flex-wrap items-center gap-2">
            {sections.map((section) => (
              <li key={section.slug}>
                <Link
                  href={`/${section.slug}`}
                  data-theme={section.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm font-medium text-foreground transition hover:border-accent-ink hover:bg-accent-soft"
                >
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-accent ring-1 ring-accent-ink/20" />
                  {section.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
