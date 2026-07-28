import { useI18n } from "../i18n/I18nContext"
import "./Contact.css"
import bgImage from "../assets/bg5.webp"

export default function Contact() {
  var { t } = useI18n()

  return (
    <section id="contact" className="section contact">
      <div className="section__bg contact__bg" style={{ backgroundImage: "url(" + bgImage + ")" }} />
      <div className="section__overlay contact__overlay" />
      <div className="section__content contact__content">
        <div className="contact__inner">
          <div className="reveal section-label">{t("contact_label")}</div>
          <h2 className="reveal reveal-delay-1 contact__title">
            {t("contact_title")}<br />
            <span className="contact__title-accent">{t("contact_title_accent")}</span>
          </h2>
          <p className="reveal reveal-delay-2 contact__intro">{t("contact_intro")}</p>
          <div className="reveal reveal-delay-3 contact__methods">
            <a href="mailto:2379269864@qq.com" className="contact__method">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" />
              </svg>
              <span className="contact__method-label">{t("contact_email")}</span>
              <span className="contact__method-value">2379269864@qq.com</span>
            </a>
            <a href="tel:13691378773" className="contact__method">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span className="contact__method-label">{t("contact_phone")}</span>
              <span className="contact__method-value">13691378773</span>
            </a>
            <a href="https://github.com/Sylengmo" target="_blank" rel="noopener noreferrer" className="contact__method">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
              </svg>
              <span className="contact__method-label">GitHub</span>
              <span className="contact__method-value">github.com/Sylengmo</span>
            </a>
          </div>
          <div className="reveal reveal-delay-4 contact__footer">
            <div className="contact__footer-line" />
            <div className="contact__footer-info">
              <span>&copy; 2026 Sy&#x51B7;&#x6F20;</span>
              <span className="contact__footer-dot">&middot;</span>
              <span>{t("contact_footer")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
