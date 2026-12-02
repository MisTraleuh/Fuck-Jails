"use client"

import { useEffect, useRef } from "react"

type Tile = {
  x: number
  y: number
  tx: number
  ty: number
  vx: number
  vy: number
}

/** The letters are the particles; the DOM text remains the accessible fallback. */
export function MagneticWord() {
  const rootRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const context = canvas.getContext("2d")
    if (!context) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let tiles: Tile[] = []
    let frame = 0
    let disposed = false
    let inView = true
    let previous = 0
    let width = 0
    let height = 0
    let tileSize = 2
    let interactionRadius = 85
    let color = ""
    const padding = 60
    const pointer = { x: -1000, y: -1000, inside: false }

    function paint() {
      if (!context) return
      context.clearRect(0, 0, width, height)
      context.fillStyle = color
      for (const tile of tiles)
        context.fillRect(tile.x, tile.y, tileSize, tileSize)
    }

    function tick(now: number) {
      frame = 0
      if (disposed || !inView || document.hidden) return
      const dt = previous ? Math.min((now - previous) / 16.667, 2) : 1
      previous = now
      let energy = 0
      let displacement = 0
      for (const tile of tiles) {
        const dx = tile.x - pointer.x
        const dy = tile.y - pointer.y
        const distance = Math.hypot(dx, dy)
        if (pointer.inside && distance < interactionRadius && distance > 0) {
          const force = (1 - distance / interactionRadius) * 2.8
          tile.vx += (dx / distance) * force * dt
          tile.vy += (dy / distance) * force * dt
        }
        tile.vx =
          (tile.vx + (tile.tx - tile.x) * 0.055 * dt) * Math.pow(0.78, dt)
        tile.vy =
          (tile.vy + (tile.ty - tile.y) * 0.055 * dt) * Math.pow(0.78, dt)
        tile.x += tile.vx * dt
        tile.y += tile.vy * dt
        energy += Math.abs(tile.vx) + Math.abs(tile.vy)
        displacement += Math.abs(tile.tx - tile.x) + Math.abs(tile.ty - tile.y)
      }
      paint()
      if (
        energy > tiles.length * 0.006 ||
        (!pointer.inside && displacement > tiles.length * 0.02)
      ) {
        frame = requestAnimationFrame(tick)
      } else if (!pointer.inside) {
        for (const tile of tiles) {
          tile.x = tile.tx
          tile.y = tile.ty
          tile.vx = 0
          tile.vy = 0
        }
        paint()
        if (root) root.dataset.motion = "rest"
      }
    }

    function wake() {
      if (
        !frame &&
        !disposed &&
        inView &&
        !document.hidden &&
        !reduced.matches
      ) {
        previous = 0
        frame = requestAnimationFrame(tick)
      }
    }

    function build() {
      if (disposed || !root || !canvas || !context) return
      cancelAnimationFrame(frame)
      frame = 0
      previous = 0
      pointer.inside = false
      const style = getComputedStyle(root)
      const box = root.getBoundingClientRect()
      if (!box.width || !box.height) return
      width = Math.ceil(box.width) + padding * 2
      height = Math.ceil(box.height) + padding * 2
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const mask = document.createElement("canvas")
      mask.width = width
      mask.height = height
      const ink = mask.getContext("2d", { willReadFrequently: true })
      if (!ink) return
      ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      ink.textBaseline = "alphabetic"
      const metrics = ink.measureText("outside")
      const size = parseFloat(style.fontSize)
      interactionRadius = Math.min(85, size * 0.7)
      const ascent = metrics.fontBoundingBoxAscent || size * 0.8
      const descent = metrics.fontBoundingBoxDescent || size * 0.2
      const baseline = padding + (box.height - ascent - descent) / 2 + ascent
      const tracking = parseFloat(style.letterSpacing) || 0
      let x = padding
      for (const letter of "outside") {
        ink.fillText(letter, x, baseline)
        x += ink.measureText(letter).width + tracking
      }
      const data = ink.getImageData(0, 0, width, height).data
      const step = Math.max(1.25, size / 38)
      tileSize = step * 0.76
      color = style.color
      tiles = []
      for (let y = padding; y < height - padding; y += step) {
        for (let x = padding; x < width - padding; x += step) {
          if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] < 110)
            continue
          const angle = (x * 0.81 + y * 0.47) * 2.4
          const spread = reduced.matches
            ? 0
            : (17 + ((x + y) % 40)) * Math.min(1, size / 100)
          tiles.push({
            tx: x,
            ty: y,
            x: x + Math.cos(angle) * spread,
            y: y + Math.sin(angle) * spread,
            vx: 0,
            vy: 0,
          })
        }
      }
      root.dataset.ready = "true"
      root.dataset.tiles = String(tiles.length)
      root.dataset.motion = reduced.matches ? "rest" : "assembling"
      paint()
      wake()
    }

    function move(event: globalThis.PointerEvent) {
      if (reduced.matches || event.pointerType === "touch" || !root) return
      const box = root.getBoundingClientRect()
      pointer.x = event.clientX - box.left + padding
      pointer.y = event.clientY - box.top + padding
      pointer.inside = true
      root.dataset.motion = "interactive"
      wake()
    }

    function leave() {
      pointer.inside = false
      if (root && !reduced.matches) root.dataset.motion = "settling"
      wake()
    }
    function visibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame)
        frame = 0
      } else wake()
    }
    const resize = new ResizeObserver(build)
    const theme = new MutationObserver(() => {
      if (!root) return
      color = getComputedStyle(root).color
      paint()
    })
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) wake()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    document.fonts.ready.then(() => {
      if (disposed) return
      build()
      resize.observe(root)
    })
    observer.observe(root)
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    root.addEventListener("pointermove", move)
    root.addEventListener("pointerleave", leave)
    document.addEventListener("visibilitychange", visibility)
    reduced.addEventListener("change", build)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      theme.disconnect()
      observer.disconnect()
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerleave", leave)
      document.removeEventListener("visibilitychange", visibility)
      reduced.removeEventListener("change", build)
    }
  }, [])

  return (
    <span ref={rootRef} className="fj-magnetic-word">
      <span className="fj-magnetic-source">outside</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </span>
  )
}
