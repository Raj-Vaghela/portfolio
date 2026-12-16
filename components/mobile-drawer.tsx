"use client"

import { ChevronUp } from "lucide-react"
import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import type { PullPhase } from "@/components/drawer-sheet"
import { LazyBoundary } from "@/components/lazy-boundary"
import { whenIdleAfterLoad } from "@/lib/idle"

// The sheet (vaul, its glass rim and the drawer copy) is only needed on phones.
// It is fetched in the background once the page has loaded, or on first touch.
const loadSheet = () => import("@/components/drawer-sheet")
const DrawerSheet = dynamic(() => loadSheet().then((module) => module.DrawerSheet), { ssr: false })

function preloadSheet() {
  loadSheet().catch(() => {
    // Retried when the drawer opens.
  })
}

const sectionLinks = new Set(["experience", "projects", "education"])
const desktopLayout = "(min-width: 64rem)"
type PullGesture = { id: number; x: number; y: number; time: number; tracking: boolean }

interface MobileDrawerProps {
  /** Server-rendered portfolio copy for the drawer. */
  content: ReactNode
  /** Server-rendered project list for the drawer's "All projects" view. */
  projects: ReactNode
}

export function MobileDrawer({ content, projects }: MobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [linkedSection, setLinkedSection] = useState<string | null>(null)
  const [pullPhase, setPullPhase] = useState<PullPhase | null>(null)
  const start = useRef<PullGesture | null>(null)
  const pullDistance = useRef(0)
  const drawer = useRef<HTMLDivElement | null>(null)
  const gestureSurface = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const didSwipe = useRef(false)
  const keyboardNavigationRef = useRef(false)
  const attachDrawer = useCallback((element: HTMLDivElement | null) => {
    drawer.current = element
    element?.style.setProperty("--portfolio-pull-distance", `${pullDistance.current}px`)
  }, [])

  const clearLinkedSection = useCallback(() => setLinkedSection(null), [])
  // The sheet failed (see LazyBoundary): close it and leave the page as it was.
  const closeAfterFailure = useCallback(() => {
    start.current = null
    setPullPhase(null)
    setIsOpen(false)
    setHasOpened(false)
  }, [])
  const openPortfolio = useCallback((phase: PullPhase | null = null) => {
    setLinkedSection(null)
    setShowProjects(false)
    setPullPhase(phase)
    setHasOpened(true)
    setIsOpen(true)
  }, [])

  useEffect(() => {
    const media = window.matchMedia(desktopLayout)
    let cancelPreload = media.matches ? () => {} : whenIdleAfterLoad(preloadSheet)

    function openLinkedSection() {
      if (media.matches) return
      const section = window.location.hash.slice(1)
      if (!sectionLinks.has(section)) return
      openPortfolio()
      setLinkedSection(section)
    }
    function handleLayoutChange() {
      if (media.matches) {
        start.current = null
        setPullPhase(null)
        setIsOpen(false)
      } else {
        cancelPreload = whenIdleAfterLoad(preloadSheet)
        openLinkedSection()
      }
    }
    const frame = requestAnimationFrame(openLinkedSection)
    window.addEventListener("hashchange", openLinkedSection)
    media.addEventListener("change", handleLayoutChange)
    return () => {
      cancelAnimationFrame(frame)
      cancelPreload()
      window.removeEventListener("hashchange", openLinkedSection)
      media.removeEventListener("change", handleLayoutChange)
    }
  }, [openPortfolio])

  function startGesture(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return
    preloadSheet()
    didSwipe.current = false
    keyboardNavigationRef.current = false
    start.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, tracking: false }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function followGesture(event: PointerEvent<HTMLElement>) {
    const gesture = start.current
    if (!gesture || gesture.id !== event.pointerId) return
    const distance = gesture.y - event.clientY
    if (!gesture.tracking) {
      if (distance < 8 || distance <= Math.abs(gesture.x - event.clientX)) return
      gesture.tracking = true
      didSwipe.current = true
      openPortfolio("tracking")
    }
    pullDistance.current = Math.max(0, distance - 5)
    drawer.current?.style.setProperty("--portfolio-pull-distance", `${pullDistance.current}px`)
    const exitDistance = Math.max(120, Math.min(240, window.innerHeight * .33))
    const progress = Math.min(1, pullDistance.current / exitDistance)
    gestureSurface.current?.parentElement?.style.setProperty("--portfolio-pull-progress", String(progress))
  }

  function finishGesture(event: PointerEvent<HTMLElement>) {
    const gesture = start.current
    if (!gesture || gesture.id !== event.pointerId) return
    const distance = gesture.y - event.clientY
    start.current = null
    if (!gesture.tracking) return
    const quickFlick = distance >= 45 && event.timeStamp - gesture.time < 220
    if (distance >= 72 || quickFlick) {
      setPullPhase("settling")
      requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }))
    } else {
      setPullPhase("returning")
      setIsOpen(false)
    }
  }

  function cancelGesture(event: PointerEvent<HTMLElement>) {
    const gesture = start.current
    if (!gesture || gesture.id !== event.pointerId) return
    start.current = null
    if (gesture.tracking) {
      setPullPhase("returning")
      setIsOpen(false)
    }
  }

  const gestureHandlers = {
    onPointerDown: startGesture,
    onPointerMove: followGesture,
    onPointerUp: finishGesture,
    onPointerCancel: cancelGesture,
    onLostPointerCapture: cancelGesture,
  }

  return (
    <>
      <div ref={gestureSurface} className="absolute inset-0 touch-none" aria-hidden="true" {...gestureHandlers} />

      <button
        ref={triggerRef}
        type="button"
        className="portfolio-wallpaper-hint"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        data-pull-tracking={pullPhase === "tracking" || undefined}
        {...gestureHandlers}
        onClick={(event) => {
          keyboardNavigationRef.current = event.detail === 0
          if (event.detail > 0 && didSwipe.current) return
          openPortfolio()
        }}
      >
        <ChevronUp size={19} aria-hidden="true" />
        <span>Swipe up to explore<span className="sr-only"> the portfolio</span></span>
      </button>

      {hasOpened && (
        <LazyBoundary onError={closeAfterFailure}>
          <DrawerSheet
            open={isOpen}
            onOpenChange={(open) => open ? openPortfolio() : setIsOpen(false)}
            pullPhase={pullPhase}
            drawerRef={attachDrawer}
            headingRef={headingRef}
            triggerRef={triggerRef}
            keyboardNavigationRef={keyboardNavigationRef}
            showProjects={showProjects}
            onShowProjectsChange={setShowProjects}
            linkedSection={linkedSection}
            onLinkedSectionShown={clearLinkedSection}
            content={content}
            projects={projects}
          />
        </LazyBoundary>
      )}
    </>
  )
}
