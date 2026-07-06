import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const glowRef = useRef(null)
  const pos = useRef({ mouseX: 0, mouseY: 0, glowX: 0, glowY: 0 })

  useEffect(() => {
    function onMove(e) {
      pos.current.mouseX = e.clientX
      pos.current.mouseY = e.clientY
    }
    window.addEventListener('mousemove', onMove)

    let raf
    function animate() {
      const p = pos.current
      p.glowX += (p.mouseX - p.glowX) * 0.12
      p.glowY += (p.mouseY - p.glowY) * 0.12
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${p.glowX}px, ${p.glowY}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
}
