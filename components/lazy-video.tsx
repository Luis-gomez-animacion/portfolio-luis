"use client"

import { useEffect, useRef } from "react"

type LazyVideoProps = {
  src: string
  className?: string
}

// Reproduce el video solo cuando está en pantalla: la página no baja todos los videos de golpe.
export function LazyVideo({ src, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: "200px 0px" },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return <video ref={ref} loop muted playsInline preload="none" className={className} />
}
