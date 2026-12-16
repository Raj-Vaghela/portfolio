"use client"

import { Component, type ReactNode } from "react"

const reloadedAtKey = "portfolio-reloaded-for-missing-code"
// Long enough that a chunk which is still missing after a reload cannot loop.
const reloadInterval = 30_000

// A file of code fetched on demand did not arrive: the network dropped, or a tab
// opened before a deployment asked for a file the new deployment no longer has.
function isChunkLoadError(error: unknown) {
  return error instanceof Error && (error.name === "ChunkLoadError" || error.message.startsWith("Failed to load chunk"))
}

// Records a reload unless one happened in the last 30 seconds. Without storage
// (blocked by the browser) a loop cannot be ruled out, so no reload happens.
function claimReload() {
  try {
    const reloadedAt = Number(sessionStorage.getItem(reloadedAtKey))
    if (Date.now() - reloadedAt < reloadInterval) return false
    sessionStorage.setItem(reloadedAtKey, String(Date.now()))
    return true
  } catch {
    return false
  }
}

interface LazyBoundaryProps {
  children: ReactNode
  /** Called in place of an error screen, to close the part that failed. */
  onError: () => void
}

/**
 * Keeps the page usable when a part loaded on demand (a dialog, the mobile
 * drawer) fails. The bundler remembers a failed download for the life of the
 * page, so the only way to get the code is a reload: missing code reloads the
 * page, which also brings a new deployment's files, at most once every 30
 * seconds. Otherwise, and for any other error, the part is closed and the page
 * stays as it was. React reports the error itself.
 */
export class LazyBoundary extends Component<LazyBoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    if (isChunkLoadError(error) && claimReload()) {
      window.location.reload()
      return
    }
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
