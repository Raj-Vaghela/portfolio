"use client"

import { memo, useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import { useTheme } from "next-themes"
import { scheduleGlass, type LiquidGlassComponent } from "@/lib/glass-scheduler"

const transparent = "transparent"
const rim = { dark: "rgba(218, 238, 255, 0.34)", light: "rgba(255, 255, 255, 0.8)" }

const surfaces = {
  card: {
    radius: 28,
    displacement: 34,
    dark: "rgba(255, 255, 255, 0.04)",
    light: "rgba(255, 255, 255, 0.07)",
    rim: null,
  },
  portraitCard: {
    radius: 23,
    displacement: 30,
    dark: "rgba(14, 17, 22, 0.04)",
    light: "rgba(14, 17, 22, 0.04)",
    rim: null,
  },
  button: {
    radius: 48,
    displacement: 36,
    dark: "rgba(20, 27, 45, 0.26)",
    light: "rgba(247, 252, 255, 0.30)",
    rim: null,
  },
  photoButton: {
    radius: 48,
    displacement: 34,
    dark: "rgba(14, 21, 33, 0.26)",
    light: "rgba(14, 21, 33, 0.26)",
    rim: null,
  },
  pill: {
    radius: 32,
    displacement: 20,
    dark: "rgba(16, 32, 54, 0.34)",
    light: "rgba(245, 251, 255, 0.35)",
    rim,
  },
} as const

type Surface = keyof typeof surfaces

const panelLens = { depth: .26, curvature: .57, bend: .46, bendWidth: .18, sheen: 1, specular: 1 }
const readingLens = { depth: .12, curvature: .28, bend: .47, bendWidth: .08, sheen: .88, specular: 1 }
const buttonLens = { depth: .28, curvature: .52, bend: .56, bendWidth: .19, sheen: 1, specular: 1 }

const layerStyle: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", minHeight: 0 }

interface GlassOpticsProps {
  surface: Surface
  backdropSelector?: string
}

/**
 * Decorative refraction layer behind a glass surface. The server renders a CSS
 * version of the glass; the refraction library takes over once the browser is
 * idle (see lib/glass-scheduler.ts), so it never delays the first paint.
 */
export const GlassOptics = memo(function GlassOptics({
  surface,
  backdropSelector = "#portfolio-glass-backdrop",
}: GlassOpticsProps) {
  const host = useRef<HTMLDivElement>(null)
  const [LiquidGlass, setLiquidGlass] = useState<LiquidGlassComponent | null>(null)
  const { forcedTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    if (!host.current) return
    return scheduleGlass(host.current, (component) => setLiquidGlass(() => component))
  }, [])

  const design = surfaces[surface]

  if (!LiquidGlass) {
    // Matches the library's own initial frame, so the hand-over is seamless.
    const fallback = {
      "--glass-radius": design.radius + "px",
      "--glass-tint-dark": design.dark,
      "--glass-tint-light": design.light,
      "--glass-rim-dark": design.rim?.dark,
      "--glass-rim-light": design.rim?.light,
    } as CSSProperties

    return (
      <div ref={host} className="glass-optics" aria-hidden="true" data-portfolio-optics={surface}>
        <div className="glass-optics-fallback" data-rim={design.rim ? "" : undefined} style={fallback} />
      </div>
    )
  }

  const dark = (forcedTheme ?? resolvedTheme) !== "light"
  const isReadingSurface = surface === "card" || surface === "portraitCard"
  const isButton = surface === "button" || surface === "photoButton"

  return (
    <div ref={host} className="glass-optics" aria-hidden="true" data-portfolio-optics={surface}>
      <LiquidGlass
        material="clear"
        refraction="lens"
        renderer="auto"
        lensOptions={isReadingSurface ? readingLens : isButton ? buttonLens : panelLens}
        radius={design.radius}
        displacementScale={design.displacement}
        aberrationIntensity={isReadingSurface ? 0 : isButton ? .015 : .22}
        blur={0}
        frost={0}
        iosBlurMode="off"
        maxScale={1}
        backdropSelector={backdropSelector}
        backdropVersion={dark ? "dark" : "light"}
        glassColor={dark ? design.dark : design.light}
        borderColor={design.rim ? (dark ? design.rim.dark : design.rim.light) : transparent}
        reveal="immediate"
        className="absolute inset-0 size-full"
        style={layerStyle}
      />
    </div>
  )
})
