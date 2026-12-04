import { ArrowRight } from 'lucide-react'
import type { Flow } from '@/lib/types'

type StepKind = 'start' | 'decision' | 'process' | 'end'

function getStepKind(step: string, index: number, total: number): StepKind {
  if (index === 0) return 'start'
  if (index === total - 1) return 'end'
  return step.trim().endsWith('?') ? 'decision' : 'process'
}

const nodeStyles: Record<StepKind, string> = {
  start: 'rounded-full bg-accent text-accent-foreground font-semibold',
  process: 'rounded-lg border border-accent-ink/40 bg-accent-soft text-foreground',
  decision: 'rounded-md border-2 border-dashed border-accent-ink bg-background text-foreground',
  end: 'rounded-full bg-accent-ink text-background font-semibold',
}

export function FlowDiagram({ flow }: { flow: Flow }) {
  const total = flow.steps.length

  return (
    <figure className="rounded-xl border border-border p-4 md:p-5">
      <figcaption className="mb-4 text-sm font-semibold text-foreground">
        Flowchart: <span className="text-accent-ink">{flow.title}</span>
      </figcaption>
      <ol className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {flow.steps.map((step, index) => {
          const kind = getStepKind(step, index, total)
          return (
            <li key={`${index}-${step}`} className="flex items-center gap-3">
              <div className={`max-w-[12rem] px-3 py-2 text-sm leading-snug ${nodeStyles[kind]}`}>
                {kind === 'decision' && <span className="sr-only">Decision: </span>}
                {step}
              </div>
              {index < total - 1 && (
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 rotate-90 text-muted-foreground sm:rotate-0" />
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-xs text-muted-foreground">
        Filled pill = start or end. Solid box = step. Dashed box = decision.
      </p>
    </figure>
  )
}
