import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionShellProps {
  id: string;
  index: string;
  label: string;
  title?: string;
  children: ReactNode;
}

/**
 * Asymmetric editorial two-column section frame:
 * Left rail slides in smoothly and stays sticky; right column holds animated content.
 */
export function SectionShell({
  id,
  index,
  label,
  title,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className="relative scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-editorial grid-cols-1 gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="h-[1px] w-6 bg-accent transition-all duration-500"
                aria-hidden="true"
              />
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {index} / {label}
              </p>
            </div>
            {title ? (
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                {title}
              </h2>
            ) : null}
          </Reveal>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}