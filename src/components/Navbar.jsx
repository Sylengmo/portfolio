import { useState, useEffect } from "react"
import { useI18n } from "../i18n/I18nContext"
import "./Navbar.css"

const navLinks = [
  { key: "nav_home", href: "#hero" },
  { key: "nav_about", href: "#about" },
  { key: "nav_projects", href: "#projects" },
  { key: "nav_gallery", href: "#gallery" },
  { key: "nav_skills", href: "#skills" },
  { key: "nav_contact", href: "#contact" },
]

export default function Navbar() {
  var [scrolled, setScrolled] = useState(false)
  var { t, lang, toggleLang } = useI18n()

  useEffect(() => {
    var handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={"navbar" + (scrolled ? " navbar--scrolled" : "")}>
      <div className="navbar__inner container">
        <a href="#hero" className="navbar__logo">
          <span className="navbar__logo-mark">&#9670;</span>
          <span className="navbar__logo-text">Sy&#x51B7;&#x6F20;</span>
        </a>
        <div className="navbar__links">
          {navLinks.map(function(link) {
            return (
              <a key={link.href} href={link.href} className="navbar__link">
                {t(link.key)}
              </a>
            );
          })}
        </div>
        <div className="navbar__right">
          <button className="navbar__lang" onClick={toggleLang}>
            {lang === "zh" ? "EN" : "&#x4E2D;"}
          </button>
          <a href="#contact" className="navbar__cta">
            {t("nav_contact_btn")} <span className="navbar__cta-arrow">&rarr;</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
