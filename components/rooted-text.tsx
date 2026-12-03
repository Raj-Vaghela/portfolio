"use client"

import { useEffect, useRef } from "react"

/**
 * "Rooted" brand wordmark: everything below the baseline (the j and g
 * descenders) is painted in the root colour. A zero-size marker sits on the
 * baseline so the clip line follows the real font metrics at any size.
 */
export function RootedText({ text, className }: { text: string; className?: string }) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const marker = markerRef.current
    if (!root || !marker) return

    const update = () => {
      const baseline = marker.getBoundingClientRect().top - root.getBoundingClientRect().top
      root.style.setProperty("--rooted-baseline", `${baseline}px`)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(root)
    document.fonts?.ready.then(update).catch(() => {})
    return () => observer.disconnect()
  }, [text])

  return (
    <span ref={rootRef} className={className ? `rooted ${className}` : "rooted"}>
      <span className="rooted-base">
        {text}
        <span ref={markerRef} className="rooted-marker" aria-hidden="true" />
      </span>
      <span className="rooted-roots" aria-hidden="true">{text}</span>
    </span>
  )
}
