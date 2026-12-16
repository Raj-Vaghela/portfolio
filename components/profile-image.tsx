"use client"

import { getImageProps } from "next/image"
import { useCallback, useState } from "react"

// Chosen by <picture> where the photo is hidden, so that layout downloads nothing.
const blankPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

interface ProfileImageProps {
  src: string
  id?: string
  alt: string
  className?: string
  /** Media query of the layout that shows this photo. It is preloaded there and not downloaded elsewhere. */
  media: string
  sizes: string
}

function resolveSource(src: string) {
  if (!src.includes("drive.google.com")) return src
  const match = src.match(/\/d\/([^/]+)|id=([^&]+)/)
  const driveId = match?.[1] || match?.[2]
  return driveId ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w2000` : src
}

export function ProfileImage({ src, id, alt, className, media, sizes }: ProfileImageProps) {
  const [loadedSrc, setLoadedSrc] = useState("")
  const [failedSrc, setFailedSrc] = useState("")
  const imageSrc = resolveSource(src)
  const hasError = !imageSrc || failedSrc === imageSrc
  const showPlaceholder = hasError || loadedSrc !== imageSrc

  // The photo may load, or fail, before React hydrates and its handlers exist.
  const checkLoaded = useCallback((image: HTMLImageElement | null) => {
    if (!image?.complete) return
    if (image.naturalWidth > 0) setLoadedSrc(imageSrc)
    else setFailedSrc(imageSrc)
  }, [imageSrc])

  const { props: image } = getImageProps({ src: imageSrc || blankPixel, alt, fill: true, sizes, loading: "eager", fetchPriority: "high" })

  return (
    <div id={id} className={"relative overflow-hidden bg-zinc-100 dark:bg-zinc-800" + (className ? " " + className : "")}>
      {!hasError && <link rel="preload" as="image" imageSrcSet={image.srcSet} imageSizes={image.sizes} media={media} fetchPriority="high" />}

      {/* Shown until the photo arrives, and instead of it if it fails. The photo
          is painted over it as soon as it decodes: it is the page's largest
          element, so it must not wait for JavaScript to reveal it. */}
      {showPlaceholder && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <div className="absolute inset-0 opacity-50">
            <div className="profile-image-blob absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl" />
            <div className="profile-image-blob absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl [animation-delay:2s]" />
            <div className="profile-image-blob absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl [animation-delay:4s]" />
          </div>
          <div className="profile-image-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-4xl md:text-6xl opacity-90 font-[family-name:var(--font-instrument-serif)] drop-shadow-2xl">
              RV
            </span>
          </div>
        </div>
      )}

      {!hasError && (
        <picture>
          <source media={"not all and " + media} srcSet={blankPixel} />
          <img
            {...image}
            alt={alt}
            ref={checkLoaded}
            className="object-cover"
            onLoad={() => setLoadedSrc(imageSrc)}
            onError={() => setFailedSrc(imageSrc)}
          />
        </picture>
      )}
    </div>
  )
}
