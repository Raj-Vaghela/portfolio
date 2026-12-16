// Helpers for work that should never compete with the first paint.

let pageLoaded: Promise<void> | undefined

/** Resolves once the window `load` event has fired. */
export function afterPageLoad() {
  pageLoaded ??= new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve()
    else window.addEventListener("load", () => resolve(), { once: true })
  })
  return pageLoaded
}

/** Runs `callback` in an idle period (or soon after, in browsers without requestIdleCallback). Returns a cancel function. */
export function whenIdle(callback: () => void, timeout = 1000) {
  if (typeof window.requestIdleCallback === "function") {
    const handle = window.requestIdleCallback(callback, { timeout })
    return () => window.cancelIdleCallback(handle)
  }
  const handle = window.setTimeout(callback, 32)
  return () => window.clearTimeout(handle)
}

/** Runs `callback` once the page has loaded and the main thread is idle. Returns a cancel function. */
export function whenIdleAfterLoad(callback: () => void, timeout = 2000) {
  let cancelled = false
  let cancelIdle = () => {}
  void afterPageLoad().then(() => {
    if (!cancelled) cancelIdle = whenIdle(callback, timeout)
  })
  return () => {
    cancelled = true
    cancelIdle()
  }
}
