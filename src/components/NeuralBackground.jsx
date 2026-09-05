import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const CONNECT_DISTANCE = 110
const MOUSE_RADIUS = 120

export default function NeuralBackground() {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    if (reducedMotion) {
      ctx.fillStyle = 'rgba(124, 92, 255, 0.4)'
      for (let i = 0; i < 40; i++) {
        ctx.beginPath()
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 2, 0, Math.PI * 2)
        ctx.fill()
      }
      return
    }

    const mouse = { x: null, y: null }
    let particles = []
    let frame

    const createParticles = () => {
      const count = Math.min(100, Math.max(30, Math.floor((canvas.width * canvas.height) / 12000)))

      particles = Array.from({ length: count }, () => {
        const size = Math.random() * 1.5 + 1
        return {
          x: Math.random() * (canvas.width - size * 2) + size,
          y: Math.random() * (canvas.height - size * 2) + size,
          vx: Math.random() * 0.4 - 0.2,
          vy: Math.random() * 0.4 - 0.2,
          size,
        }
      })
    }

    const updateParticle = (particle) => {
      if (particle.x > canvas.width || particle.x < 0) particle.vx = -particle.vx
      if (particle.y > canvas.height || particle.y < 0) particle.vy = -particle.vy

      particle.x += particle.vx
      particle.y += particle.vy

      if (mouse.x !== null) {
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y
        if (Math.hypot(dx, dy) < MOUSE_RADIUS) {
          particle.x += dx * 0.015
          particle.y += dy * 0.015
        }
      }

      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2, false)
      ctx.fillStyle = '#7C5CFF'
      ctx.fill()
    }

    const connectParticles = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const distance = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y)
          if (distance >= CONNECT_DISTANCE) continue

          const opacity = 1 - distance / CONNECT_DISTANCE
          ctx.strokeStyle = `rgba(0, 229, 160, ${opacity * 0.15})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(particles[a].x, particles[a].y)
          ctx.lineTo(particles[b].x, particles[b].y)
          ctx.stroke()
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(updateParticle)
      connectParticles()
      frame = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      createParticles()
    }

    const handleMouseMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handleMouseOut = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseout', handleMouseOut)

    createParticles()
    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseout', handleMouseOut)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed top-0 left-0 -z-10 h-screen w-screen opacity-65"
    />
  )
}
