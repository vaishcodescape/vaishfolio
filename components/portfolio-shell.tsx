"use client"

import type { ReactNode } from "react"
import { useEffect, useRef, useSyncExternalStore } from "react"

type Section = { id: string; label: string; content: ReactNode }

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

type PortfolioShellProps = {
  profile: ReactNode
  actions: ReactNode
  sections: Section[]
}

/** Profile sidebar beside a pane showing the section named in the URL hash. */
export function PortfolioShell({ profile, actions, sections }: PortfolioShellProps) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "")
  const active = sections.some(({ id }) => id === hash) ? hash : sections[0].id
  const paneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    paneRef.current?.scrollTo({ top: 0 })
  }, [active])

  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-16 md:py-8">
      <div className="grid w-full max-w-3xl gap-10 md:grid-cols-[10.5rem_minmax(0,1fr)] md:items-start">
        <aside className="flex flex-col items-center gap-4 md:items-start md:pt-2">
          {profile}
          <nav
            aria-label="Sections"
            className="mt-2 flex flex-wrap items-center justify-center gap-y-2 text-sm md:-ml-2 md:justify-start"
          >
            {sections.map(({ id, label }, index) => (
              <div key={id} className="flex items-center">
                <a
                  href={`#${id}`}
                  aria-current={id === active ? "true" : undefined}
                  className="px-2 text-brand/70 transition-colors hover:text-brand aria-[current]:text-white"
                >
                  {label}
                </a>
                {index < sections.length - 1 && <span aria-hidden="true" className="h-4 w-px bg-brand/30" />}
              </div>
            ))}
          </nav>
          {actions}
        </aside>
        <div
          ref={paneRef}
          tabIndex={0}
          role="region"
          aria-label="Section content"
          className="min-w-0 outline-none focus-visible:ring-1 focus-visible:ring-brand/40 md:h-[min(28rem,calc(100dvh-4rem))] md:overflow-y-auto md:pr-4"
        >
          {sections.map(({ id, content }) => (
            // Not the hash itself, so the browser does not also jump to it.
            <section key={id} id={`panel-${id}`} hidden={id !== active}>
              {content}
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
