import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import { draw, HEIGHT, newGame, paddleAt, step, WIDTH, type Input } from '../lib/pong'

const FRAME = 1000 / 60

export default function Pong() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const game = newGame()
    const input: Input = { human: false, direction: 0 }
    const listeners = new AbortController()
    const { signal } = listeners

    const release = () => {
      input.human = false
      input.direction = 0
    }
    canvas.addEventListener(
      'pointermove',
      (e) => {
        const box = canvas.getBoundingClientRect()
        input.human = true
        game.left = paddleAt(((e.clientY - box.top) / box.height) * HEIGHT)
      },
      { signal },
    )
    canvas.addEventListener('pointerleave', release, { signal })
    canvas.addEventListener('blur', release, { signal })
    canvas.addEventListener('keyup', () => (input.direction = 0), { signal })
    canvas.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
        e.preventDefault() // keep the page from scrolling
        input.human = true
        input.direction = e.key === 'ArrowUp' ? -1 : 1
      },
      { signal },
    )

    draw(ctx, game)
    if (prefersReducedMotion()) return () => listeners.abort()

    // Pause while scrolled off screen.
    let visible = true
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    observer.observe(canvas)

    // Fixed 60 Hz steps, so the game runs at the same speed on any display.
    let last = performance.now()
    let pending = 0
    let frame = requestAnimationFrame(function loop(now) {
      pending += Math.max(0, Math.min(50, now - last))
      last = now
      for (; pending >= FRAME; pending -= FRAME) if (visible) step(game, input)
      if (visible) draw(ctx, game)
      frame = requestAnimationFrame(loop)
    })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      listeners.abort()
    }
  }, [])

  return (
    <figure>
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        tabIndex={0}
        role="img"
        aria-label="A small game of Pong. Use the up and down arrow keys to move the left paddle."
        className="block aspect-2/1 w-full cursor-ns-resize touch-pan-y border-10 border-night bg-night [image-rendering:pixelated]"
      />
      <figcaption className="mt-2.5 text-[15px] text-white min-[821px]:pl-[10%]">
        Pong at 64×32, the screen size my CHIP-8 interpreter draws. You're on the left.
      </figcaption>
    </figure>
  )
}