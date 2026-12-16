import type { LiquidGlass } from "simple-liquid-glass"
import { afterPageLoad, whenIdle } from "@/lib/idle"

export type LiquidGlassComponent = typeof LiquidGlass
type Activate = (component: LiquidGlassComponent) => void

// Each glass surface builds displacement maps on the main thread when it starts.
// Starting every surface during hydration produced one long blocking task, so
// surfaces start one at a time in idle periods: visible ones first, then the
// rest of the page. Nothing starts before the window load event, surfaces in
// the hidden layout (display: none) wait until a resize shows them, and the
// library itself is downloaded only once a surface needs it.
const pending = new Map<Element, Activate>()
let library: Promise<LiquidGlassComponent> | null = null
let scheduled = false
let listening = false

function loadLibrary() {
  library ??= import("simple-liquid-glass").then((module) => module.LiquidGlass)
  return library
}

function isRendered(element: Element) {
  return element.getClientRects().length > 0
}

function isNearViewport(element: Element) {
  const bounds = element.getBoundingClientRect()
  return bounds.bottom > -window.innerHeight * .5 && bounds.top < window.innerHeight * 1.5
}

function nextSurface() {
  let offscreen: [Element, Activate] | undefined
  for (const entry of pending) {
    if (!isRendered(entry[0])) continue
    if (isNearViewport(entry[0])) return entry
    offscreen ??= entry
  }
  return offscreen
}

function schedule() {
  if (scheduled || pending.size === 0) return
  scheduled = true
  void afterPageLoad().then(() => whenIdle(async () => {
    try {
      const component = await loadLibrary()
      const entry = nextSurface()
      if (!entry) return
      pending.delete(entry[0])
      entry[1](component)
    } catch {
      // The CSS fallback stays in place. A later resize or new surface retries.
      library = null
      return
    } finally {
      scheduled = false
    }
    schedule()
  }))
}

function onLayoutChange() {
  schedule()
}

/** Starts the glass effect on `element` when the browser is idle. Returns a cleanup. */
export function scheduleGlass(element: Element, activate: Activate) {
  pending.set(element, activate)
  if (!listening) {
    listening = true
    window.addEventListener("resize", onLayoutChange, { passive: true })
  }
  schedule()

  return () => {
    pending.delete(element)
  }
}
