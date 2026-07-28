import { useEffect, useState } from "react"
import { I18nProvider } from "./i18n/I18nContext"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Gallery from "./components/Gallery"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Contact from "./components/Contact"
import "./styles/global.css"

function AppContent() {
  var [progress, setProgress] = useState(0)

  useEffect(function() {
    var handleScroll = function() {
      var scrollTop = window.scrollY
      var docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return function() { window.removeEventListener("scroll", handleScroll) }
  }, [])

  useEffect(function() {
    var glow = document.querySelector(".mouse-glow")
    if (!glow) return
    var handleMove = function(e) {
      glow.style.left = e.clientX + "px"
      glow.style.top = e.clientY + "px"
    }
    window.addEventListener("mousemove", handleMove, { passive: true })
    return function() { window.removeEventListener("mousemove", handleMove) }
  }, [])

  useEffect(function() {
    var observer = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    )
    var revealEls = document.querySelectorAll(".reveal")
    revealEls.forEach(function(el) { observer.observe(el) })
    return function() { observer.disconnect() }
  }, [])

  return (
    <>
      <div className="mouse-glow" />
      <div className="scroll-progress">
        <div className="scroll-progress__bar" style={{ height: progress + "%" }} />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  )
}
