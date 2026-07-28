import { useEffect, useState } from "react"
import { useI18n } from "../i18n/I18nContext"
import "./Hero.css"
import bgImage from "../assets/bg1.webp"

export default function Hero() {
  var [textVisible, setTextVisible] = useState(false)
  var { t } = useI18n()

  useEffect(() => {
    var timer = setTimeout(() => setTextVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="section hero">
      <div className="section__bg hero__bg" style={{ backgroundImage: "url(" + bgImage + ")" }} />
      <div className="section__overlay hero__overlay" />
      <div className="section__content hero__content container">
        <div className={"hero__inner" + (textVisible ? " hero__inner--visible" : "")}>
          <div className="reveal hero__badge">
            <span className="hero__badge-dot" />
            {t("hero_badge")}
          </div>
          <h1 className="hero__title">
            <span className="hero__title-line hero__title-line--main">Sy&#x51B7;&#x6F20;</span>
            <span className="hero__title-line hero__title-line--sub">
              {t("hero_title_sub")}
            </span>
          </h1>
          <p className="reveal reveal-delay-1 hero__desc">
            {t("hero_desc_line1")}<br />
            {t("hero_desc_line2")}
          </p>
          <div className="reveal reveal-delay-2 hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              {t("hero_cta_projects")} <span className="hero__btn-arrow">&rarr;</span>
            </a>
            <a href="#contact" className="hero__btn hero__btn--outline">
              {t("hero_cta_contact")}
            </a>
          </div>
        </div>
        <div className="reveal reveal-delay-3 hero__scroll">
          <span className="hero__scroll-text">{t("hero_scroll")}</span>
          <div className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}
