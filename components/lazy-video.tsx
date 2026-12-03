"use client"

import { useEffect, useRef } from "react"

type LazyVideoProps = {
  src: string
  className?: string
  /** Cargar de entrada (para videos que se ven apenas abre la página). */
  eager?: boolean
}

// Póster = primer cuadro del video, generado en /public/posters con la misma ruta.
export function posterFor(src: string) {
  if (!src.startsWith("/")) return undefined
  return "/posters" + src.replace(/\.(mp4|mov|webm)$/i, ".jpg")
}

// Baja el video un poco antes de que aparezca, lo reproduce solo cuando está en pantalla
// y reintenta si el navegador no lo dejó arrancar a la primera.
export function LazyVideo({ src, className, eager = false }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    // React no siempre deja "muted" como atributo: sin esto el navegador bloquea el autoplay.
    video.muted = true
    video.defaultMuted = true
    video.setAttribute("muted", "")
    video.playsInline = true

    let visible = false

    const load = () => {
      if (video.getAttribute("src")) return
      video.preload = "auto"
      video.src = src
      video.load()
    }

    const tryPlay = () => {
      if (!visible || document.hidden) return
      load()
      const p = video.play()
      if (p) p.catch(() => {})
    }

    const onReady = () => tryPlay()
    video.addEventListener("loadeddata", onReady)
    video.addEventListener("canplay", onReady)
    video.addEventListener("stalled", onReady)

    // Precarga: arranca la descarga cuando el video está cerca de entrar en pantalla.
    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load()
      },
      { rootMargin: "600px 0px" },
    )

    // Reproducción: play/pause según esté a la vista.
    const playObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) tryPlay()
        else video.pause()
      },
      { threshold: 0.15 },
    )

    const onVisibility = () => (document.hidden ? video.pause() : tryPlay())
    document.addEventListener("visibilitychange", onVisibility)

    if (eager) load()
    preloadObserver.observe(video)
    playObserver.observe(video)

    return () => {
      preloadObserver.disconnect()
      playObserver.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      video.removeEventListener("loadeddata", onReady)
      video.removeEventListener("canplay", onReady)
      video.removeEventListener("stalled", onReady)
    }
  }, [src, eager])

  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      preload="none"
      poster={posterFor(src)}
      aria-hidden="true"
      className={className}
    />
  )
}
