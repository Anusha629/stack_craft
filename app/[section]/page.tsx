import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SectionHero } from '@/components/section-hero'
import { TopicToc } from '@/components/topic-toc'
import { TopicArticle } from '@/components/topic-article'
import { SectionPager } from '@/components/section-pager'
import { getSection, getSectionPosition, sections } from '@/lib/sections'
import { LEVELS, LEVEL_INFO } from '@/lib/types'

type SectionPageProps = {
  params: Promise<{ section: string }>
}

export function generateStaticParams() {
  return sections.map((section) => ({ section: section.slug }))
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section: slug } = await params
  const section = getSection(slug)
  if (!section) return {}

  return {
    title: `${section.name}: Basic to Advanced | Learn Web Dev`,
    description: section.tagline,
  }
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section: slug } = await params
  const section = getSection(slug)
  if (!section) notFound()

  return (
    <>
      <SectionHero section={section} position={getSectionPosition(section.slug) + 1} />

      <div
        data-theme={section.slug}
        className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[13rem_1fr]"
      >
        <TopicToc topics={section.topics} />

        <div className="min-w-0 space-y-16">
          {LEVELS.map((level) => {
            const levelTopics = section.topics.filter((topic) => topic.level === level)
            const headingId = `${section.slug}-${level}`

            return (
              <section key={level} aria-labelledby={headingId} className="space-y-8">
                <div className="space-y-1 border-b border-border pb-4">
                  <h2 id={headingId} className="scroll-mt-28 text-2xl font-bold text-foreground">
                    {level}
                  </h2>
                  <p className="text-muted-foreground">{LEVEL_INFO[level]}</p>
                </div>

                {levelTopics.map((topic) => (
                  <TopicArticle
                    key={topic.id}
                    topic={topic}
                    number={section.topics.indexOf(topic) + 1}
                    language={section.language}
                  />
                ))}
              </section>
            )
          })}

          <SectionPager slug={section.slug} />
        </div>
      </div>
    </>
  )
}
