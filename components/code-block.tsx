type CodeBlockProps = {
  code: string
  label: string
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border">
      <figcaption className="border-b border-border bg-muted px-4 py-2 text-xs font-medium text-muted-foreground">
        {label}
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={label}
        className="overflow-x-auto bg-muted/40 p-4 text-sm leading-relaxed text-foreground"
      >
        <code className="font-mono">{code}</code>
      </pre>
    </figure>
  )
}
