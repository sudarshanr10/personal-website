import { useEffect, useRef } from 'react'

/**
 * Interactive dot field for the hero: dots drift toward the cursor and a ripple
 * travels outward on click. Canvas-based, DPR-capped, and the loop stops when the
 * hero is off-screen or the tab is hidden.
 */
const SPACING = 30
const PULL_RADIUS = 160
const PULL_STRENGTH = 14
const RIPPLE_SPEED = 0.9 // px per ms
const RIPPLE_WIDTH = 70
const RIPPLE_LIFE = 1400 // ms

type Ripple = { x: number; y: number; t: number }

const HeroDots = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const host = canvas.parentElement!
    let w = 0, h = 0, dpr = 1
    let dots: { x: number; y: number }[] = []
    const mouse = { x: -9999, y: -9999, active: false }
    const ripples: Ripple[] = []
    let raf = 0
    let visible = true

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = host.clientWidth
      h = host.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      const offX = (w % SPACING) / 2, offY = (h % SPACING) / 2
      for (let y = offY; y < h; y += SPACING) for (let x = offX; x < w; x += SPACING) dots.push({ x, y })
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const dark = document.documentElement.classList.contains('dark')
      const rgb = dark ? '129,140,248' : '99,102,241'
      const cx = w / 2, cy = h / 2
      const maxD = Math.hypot(cx, cy)

      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > RIPPLE_LIFE) ripples.splice(i, 1)

      for (const d of dots) {
        let x = d.x, y = d.y, boost = 0

        // Cursor attraction
        if (mouse.active) {
          const dx = mouse.x - d.x, dy = mouse.y - d.y
          const dist = Math.hypot(dx, dy)
          if (dist < PULL_RADIUS) {
            const f = 1 - dist / PULL_RADIUS
            x += (dx / (dist || 1)) * f * PULL_STRENGTH
            y += (dy / (dist || 1)) * f * PULL_STRENGTH
            boost = Math.max(boost, f)
          }
        }

        // Click ripples push dots outward as the ring passes
        for (const r of ripples) {
          const age = now - r.t
          const radius = age * RIPPLE_SPEED
          const dx = d.x - r.x, dy = d.y - r.y
          const dist = Math.hypot(dx, dy)
          const band = 1 - Math.abs(dist - radius) / RIPPLE_WIDTH
          if (band > 0) {
            const fade = 1 - age / RIPPLE_LIFE
            const push = band * fade * 10
            x += (dx / (dist || 1)) * push
            y += (dy / (dist || 1)) * push
            boost = Math.max(boost, band * fade)
          }
        }

        // Base visibility: strongest in the center, fading to the edges
        const vignette = Math.max(0, 1 - Math.hypot(d.x - cx, d.y - cy) / (maxD * 0.85))
        const alpha = Math.min(1, (dark ? 0.16 : 0.2) * vignette + boost * 0.7)
        if (alpha < 0.02) continue
        ctx.fillStyle = `rgba(${rgb},${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, 1.2 + boost * 1.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop) }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.active = true
    }
    const onLeave = () => { mouse.active = false }
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() })
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })
    const ro = new ResizeObserver(resize)

    resize()
    ro.observe(host)
    io.observe(host)
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', onVisibility)
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden />
}

export default HeroDots
