import { useState, useEffect } from "react"
import "./Navbar.css"

const navLinks = [
  { label: "首页", href: "#hero" },
  { label: "关于", href: "#about" },
  { label: "项目", href: "#projects" },
  { label: "能力", href: "#skills" },
  { label: "联系", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <a href="#hero" className="navbar__logo">
          <span className="navbar__logo-mark">&#9670;</span>
          <span className="navbar__logo-text">Sy冷漠</span>
        </a>
        <div className="navbar__links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="navbar__cta">
          联系我 <span className="navbar__cta-arrow">&rarr;</span>
        </a>
      </div>
    </nav>
  )
}
