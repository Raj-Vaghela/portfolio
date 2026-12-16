"use client"

import { ArrowLeft, X } from "lucide-react"
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react"
import { Drawer } from "vaul"
import { DrawerRim } from "@/components/drawer-rim"
import { GlassOptics } from "@/components/glass-optics"
import { PortfolioActionsProvider, usePortfolioActions, type PortfolioActions } from "@/components/portfolio-actions"
import { profile } from "@/lib/profile"

export type PullPhase = "tracking" | "settling" | "returning"

interface DrawerSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pullPhase: PullPhase | null
  drawerRef: (element: HTMLDivElement | null) => void
  headingRef: RefObject<HTMLHeadingElement | null>
  triggerRef: RefObject<HTMLButtonElement | null>
  keyboardNavigationRef: RefObject<boolean>
  showProjects: boolean
  onShowProjectsChange: (show: boolean) => void
  linkedSection: string | null
  onLinkedSectionShown: () => void
  content: ReactNode
  projects: ReactNode
}

/** The mobile portfolio drawer. Loaded on demand by components/mobile-drawer.tsx. */
export function DrawerSheet({
  open,
  onOpenChange,
  pullPhase,
  drawerRef,
  headingRef,
  triggerRef,
  keyboardNavigationRef,
  showProjects,
  onShowProjectsChange,
  linkedSection,
  onLinkedSectionShown,
  content,
  projects,
}: DrawerSheetProps) {
  const scroll = useRef<HTMLDivElement>(null)
  const projectsTrigger = useRef<HTMLElement | null>(null)
  const savedScroll = useRef(0)
  const dialogs = usePortfolioActions()

  useEffect(() => {
    if (!open || !linkedSection || showProjects) return
    const frame = requestAnimationFrame(() => {
      document.getElementById("mobile-" + linkedSection)?.scrollIntoView({ block: "start" })
      onLinkedSectionShown()
    })
    return () => cancelAnimationFrame(frame)
  }, [open, linkedSection, showProjects, onLinkedSectionShown])

  // Inside the drawer, "View All Projects" swaps the drawer's view instead of opening a dialog.
  const actions = useMemo<PortfolioActions>(() => ({
    open(dialog, trigger) {
      if (dialog !== "projects") return dialogs.open(dialog, trigger)
      projectsTrigger.current = trigger ?? null
      savedScroll.current = scroll.current?.scrollTop ?? 0
      onShowProjectsChange(true)
      requestAnimationFrame(() => {
        scroll.current?.scrollTo(0, 0)
        headingRef.current?.focus({ preventScroll: true })
      })
    },
    preload(dialog) {
      if (dialog !== "projects") dialogs.preload(dialog)
    },
  }), [dialogs, headingRef, onShowProjectsChange])

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} autoFocus>
      <Drawer.Portal>
        <Drawer.Overlay
          className="portfolio-notification-overlay"
          onPointerDown={() => { keyboardNavigationRef.current = false }}
        />
        <Drawer.Content
          ref={drawerRef}
          className="portfolio-notification-drawer"
          data-pull-phase={pullPhase ?? undefined}
          onPointerDownCapture={() => { keyboardNavigationRef.current = false }}
          onKeyDownCapture={() => { keyboardNavigationRef.current = true }}
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            if (pullPhase !== "tracking") headingRef.current?.focus({ preventScroll: true })
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (keyboardNavigationRef.current) triggerRef.current?.focus()
          }}
        >
          <DrawerRim />
          <div className="portfolio-drawer-header">
            <Drawer.Handle className="portfolio-drawer-handle" />
            <div className="portfolio-drawer-toolbar">
              <Drawer.Title ref={headingRef} tabIndex={-1}>{showProjects ? "All projects" : "Portfolio"}</Drawer.Title>
              {showProjects && (
                <button
                  className="portfolio-drawer-back portfolio-glass-button"
                  aria-label="Back to portfolio"
                  onClick={(event) => {
                    const returnToTrigger = event.detail === 0
                    onShowProjectsChange(false)
                    requestAnimationFrame(() => {
                      scroll.current?.scrollTo(0, savedScroll.current)
                      const focusTarget = returnToTrigger ? projectsTrigger.current : headingRef.current
                      focusTarget?.focus({ preventScroll: true })
                    })
                  }}
                >
                  <GlassOptics surface="photoButton" backdropSelector="#portfolio-mobile-portrait" />
                  <ArrowLeft size={19} aria-hidden="true" />
                </button>
              )}
              <Drawer.Close className="portfolio-drawer-close portfolio-glass-button" aria-label="Close portfolio">
                <GlassOptics surface="photoButton" backdropSelector="#portfolio-mobile-portrait" />
                <X size={18} aria-hidden="true" />
              </Drawer.Close>
            </div>
            <Drawer.Description className="sr-only">Raj Vaghela’s work, projects, education and background.</Drawer.Description>
          </div>

          <div ref={scroll} className="portfolio-notification-scroll" onScroll={(event) => { event.currentTarget.dataset.scrolled = event.currentTarget.scrollTop > 12 ? "true" : "false" }}>
            <PortfolioActionsProvider value={actions}>
              {showProjects ? projects : content}
            </PortfolioActionsProvider>
            <footer className="portfolio-drawer-finale" aria-label="Afterword and contact">
              <div className="portfolio-finale-topline"><span>AN AFTERWORD</span><span>RV / 01</span></div>
              <h3>The next good idea<br />starts with <em>hello.</em></h3>
              <p className="portfolio-finale-message">I build things, ask questions, and enjoy good conversations. Have one in mind?</p>
              <a className="portfolio-finale-cta" href={`mailto:${profile.email}?subject=Hello%20Raj`}>
                <span>Start a conversation</span><span aria-hidden="true">↗</span>
              </a>
              <nav className="portfolio-finale-bottom" aria-label="Closing links">
                <a href="https://linkedin.com/in/raj-vaghela" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <button type="button" onClick={() => scroll.current?.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
              </nav>
              <div className="portfolio-finale-signoff">
                <span>LEICESTER, UK</span>
                <strong aria-label="Raj">raj.</strong>
              </div>
            </footer>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
