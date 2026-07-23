import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId, particles = []
    const COUNT = 60

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }

    const createParticles = () => {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6, alpha: Math.random() * 0.3 + 0.1,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height)
      grad.addColorStop(0, 'rgba(8,8,15,0)')
      grad.addColorStop(0.5, 'rgba(10,8,20,0.3)')
      grad.addColorStop(1, 'rgba(15,10,25,0.6)')
      ctx.fillStyle = grad; ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,169,110,${p.alpha})`; ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x, dy = p.y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(124,95,170,${0.06 * (1 - dist / 150)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      })
      animationId = requestAnimationFrame(draw)
    }

    resize(); createParticles(); draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__overlay" />
      <div className="hero__content container">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          AI &#x6DF1;&#x5EA6;&#x5B66;&#x4E60; &#xB7; &#x6E17;&#x900F;&#x6D4B;&#x8BD5; &#xB7; &#x89C6;&#x89C9;&#x8BBE;&#x8BA1;
        </div>
        <h1 className="hero__title">
          <span className="hero__title-line">Sy冷漠</span>
          <span className="hero__title-sub">Sy冷漠</span>
        </h1>
        <p className="hero__description">
          &#x4FE1;&#x606F;&#x5B89;&#x5168;&#x4E13;&#x4E1A;&#x672C;&#x79D1;&#x751F; &#xB7; &#x56FD;&#x5BB6;&#x7EA7;&#x5927;&#x521B;&#x6838;&#x5FC3;&#x5F00;&#x53D1;<br />
          &#x63A2;&#x7D22; AI &#x4E0E;&#x5B89;&#x5168;&#x7684;&#x4EA4;&#x53C9;&#x9886;&#x57DF;&#xFF0C;&#x6784;&#x5EFA;&#x6709;&#x6DF1;&#x5EA6;&#x7684;&#x6280;&#x672F;&#x65B9;&#x6848;
        </p>
        <div className="hero__actions">
          <a href="#projects" className="hero__btn hero__btn--primary">
            &#x67E5;&#x770B;&#x9879;&#x76EE; <span className="hero__btn-arrow">&#x2192;</span>
          </a>
          <a href="#contact" className="hero__btn hero__btn--outline">&#x8054;&#x7CFB;&#x6211;</a>
        </div>
        <div className="hero__scroll">
          <div className="hero__scroll-bar" />
        </div>
      </div>
    </section>
  )
}
