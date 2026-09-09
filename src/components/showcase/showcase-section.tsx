import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ShowcaseItemProps {
  /** Component name, as exported. */
  name: string;
  /** Path under `src/components/`, without extension — e.g. `ui/button`. */
  file: string;
  /** The named exports this demo uses, shown as a copyable import line. */
  exports: readonly string[];
  description?: string;
  children: ReactNode;
  className?: string;
}

/**
 * One entry in the gallery: the component's name, the exact import line for it,
 * and a live preview.
 *
 * The import line is generated from the same `file` and `exports` values the
 * demo above it was written against, so what you copy is what is rendered.
 */
export function ShowcaseItem({
  name,
  file,
  exports,
  description,
  children,
  className,
}: ShowcaseItemProps) {
  const importLine = `import { ${exports.join(', ')} } from '@/components/${file}';`;

  return (
    <div
      id={file.split('/').pop()}
      className="bg-card text-card-foreground scroll-mt-20 rounded-lg border"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b px-4 py-3">
        <h3 className="font-medium">{name}</h3>
        <code className="text-muted-foreground font-mono text-xs">
          src/components/{file}.tsx
        </code>
      </div>

      {description ? (
        <p className="text-muted-foreground border-b px-4 py-3 text-sm">
          {description}
        </p>
      ) : null}

      <div className="overflow-x-auto border-b px-4 py-3">
        <pre className="text-muted-foreground font-mono text-xs leading-relaxed">
          <code>{importLine}</code>
        </pre>
      </div>

      <div className={cn('flex flex-wrap items-center gap-3 p-6', className)}>
        {children}
      </div>
    </div>
  );
}

interface ShowcaseSectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function ShowcaseSection({
  id,
  title,
  description,
  children,
}: ShowcaseSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="text-muted-foreground text-sm">{description}</p>
        ) : null}
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}
