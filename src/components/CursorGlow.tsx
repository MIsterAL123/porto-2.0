import { useEffect, useState } from 'react'

function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')

    if (!mediaQuery.matches) {
      return
    }

    const updatePosition = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY })
      setIsReady(true)
    }

    window.addEventListener('mousemove', updatePosition)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
    }
  }, [])

  if (!isReady) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 hidden h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,255,178,0.18)_0%,rgba(0,255,178,0.06)_36%,rgba(0,255,178,0)_72%)] blur-2xl transition-transform duration-200 ease-out md:block"
      style={{ transform: `translate(${position.x - 96}px, ${position.y - 96}px)` }}
    />
  )
}

export default CursorGlow
