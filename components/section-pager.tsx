import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { sections } from '@/lib/sections'
import type { SectionSlug } from '@/lib/types'

export function SectionPager({ slug }: { slug: SectionSlug }) {
  const index = sections.findIndex((section) => section.slug === slug)
  const previous = sections[index - 1]
  const next = sections[index + 1]

  return (
    <nav aria-label="Other sections" className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
      {previous ? (
        <Link
          href={`/${previous.slug}`}
          data-theme={previous.slug}
          className="group rounded-xl border border-border p-5 transition hover:border-accent-ink hover:bg-accent-soft"
        >
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Previous section
          </span>
          <span className="mt-1 block text-lg font-semibold text-foreground">{previous.name}</span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      {next && (
        <Link
          href={`/${next.slug}`}
          data-theme={next.slug}
          className="group rounded-xl border border-border p-5 text-left transition hover:border-accent-ink hover:bg-accent-soft sm:text-right"
        >
          <span className="flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
            Next section
            <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
          </span>
          <span className="mt-1 block text-lg font-semibold text-foreground">{next.name}</span>
        </Link>
      )}
    </nav>
  )
}
