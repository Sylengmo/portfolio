import { useState } from "react"
import { useI18n } from "../i18n/I18nContext"
import "./Gallery.css"
import bgImage from "../assets/gallery1.webp"

const works = [
  { title: "", subtitle: "", gradient: "linear-gradient(135deg, #1a1028 0%, #0f0a1a 40%, #2a1a3a 100%)" },
  { title: "", subtitle: "", gradient: "linear-gradient(135deg, #0c0c22 0%, #1a1028 40%, #0a0a30 100%)" },
  { title: "", subtitle: "", gradient: "linear-gradient(135deg, #1a1520 0%, #0f0a20 40%, #2a1525 100%)" },
  { title: "", subtitle: "", gradient: "linear-gradient(135deg, #0f0a1a 0%, #1a1528 40%, #0a0a2e 100%)" },
]

export default function Gallery() {
  var { t } = useI18n()
  var [expanded, setExpanded] = useState(null)

  return (
    <section id="gallery" className="section gallery">
      <div className="gallery__bg" style={{ backgroundImage: "url(" + bgImage + ")" }} />
      <div className="section__overlay" />
      <div className="section__content container">
        <div className="reveal section-label">{t("gallery_label")}</div>
        <div className="reveal reveal-delay-1 gallery__header">
          <h2 className="section-title">{t("gallery_title")}</h2>
          <p className="section-subtitle">{t("gallery_subtitle")}</p>
        </div>
        <div className="gallery__grid">
          {works.map(function(work, i) {
            return (
              <div
                key={i}
                className={
                  "gallery__card" +
                  (expanded === i ? " gallery__card--expanded" : "")
                }
                onClick={function() {
                  setExpanded(expanded === i ? null : i);
                }}
              >
                <div
                  className="gallery__card-img"
                  style={{
                    backgroundImage: work.image ? "url(" + work.image + ")" : work.gradient,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                >
                  <div className="gallery__card-placeholder">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M21 15l-5-5L5 21" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="reveal reveal-delay-3 gallery__coming">
            <span className="gallery__coming-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h0" />
              </svg>
            </span>
            <p>{t("gallery_more")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
