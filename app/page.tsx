import { SectionCard } from '@/components/section-card'
import { sections } from '@/lib/sections'

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            From basics to advanced
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground text-balance md:text-6xl">
            Learn JavaScript, React and Next.js with clear notes and diagrams
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Every topic has short notes, a flowchart that shows how the idea works, and a code
            example. Each section runs from Basic through Intermediate to Advanced.
          </p>
          <div aria-hidden="true" className="mt-10 grid h-1.5 max-w-md grid-cols-3 overflow-hidden rounded-full">
            <div data-theme="javascript" className="bg-accent" />
            <div data-theme="react" className="bg-accent" />
            <div data-theme="nextjs" className="bg-accent" />
          </div>
        </div>
      </section>

      <section aria-labelledby="sections-heading" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="sections-heading" className="sr-only">
          Choose a section
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => (
            <SectionCard key={section.slug} section={section} />
          ))}
        </div>
      </section>
    </>
  )
}
