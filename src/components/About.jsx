import { useI18n } from "../i18n/I18nContext"
import "./About.css"
import bgImage from "../assets/bg2.webp"

const stats = [
  { key: "stat_national", value: "2", suffix: "+" },
  { key: "stat_provincial", value: "4", suffix: "+" },
  { key: "stat_ranking", value: "15", suffix: "%" },
  { key: "stat_experience", value: "2", suffix: "" },
]

export default function About() {
  var { t } = useI18n();

  return (
    <section id="about" className="section about">
      <div className="section__bg about__bg" style={{ backgroundImage: "url(" + bgImage + ")" }} />
      <div className="section__overlay" />
      <div className="section__content about__content container">
        <div className="about__grid">
          <div className="about__left">
            <div className="reveal section-label">{t("about_label")}</div>
            <h2 className="reveal reveal-delay-1 section-title about__title">
              {t("about_title_line1")}<br />
              {t("about_title_line2")}
            </h2>
            <div className="reveal reveal-delay-2 about__avatar-wrapper">
              <div className="about__avatar">
                <svg viewBox="0 0 120 120" fill="none" className="about__avatar-svg">
                  <rect width="120" height="120" rx="16" fill="url(#avatarGrad)" />
                  <defs>
                    <linearGradient id="avatarGrad" x1="0" y1="0" x2="120" y2="120">
                      <stop offset="0%" stopColor="#1a1028" /><stop offset="100%" stopColor="#0f0a1a" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="42" r="18" stroke="rgba(201,169,110,0.3)" strokeWidth="1.5" fill="rgba(201,169,110,0.08)" />
                  <path d="M32 92c0-15.5 12.5-28 28-28s28 12.5 28 28" stroke="rgba(201,169,110,0.3)" strokeWidth="1.5" fill="none" />
                  <path d="M48 38c0 6.6 5.4 12 12 12s12-5.4 12-12" stroke="rgba(124,95,170,0.4)" strokeWidth="1" fill="none" />
                  <circle cx="55" cy="40" r="2" fill="rgba(201,169,110,0.5)" /><circle cx="65" cy="40" r="2" fill="rgba(201,169,110,0.5)" />
                </svg>
              </div>
            </div>
            <div className="reveal reveal-delay-3 about__contact">
              <div className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
                <span>2379269864@qq.com</span>
              </div>
              <div className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                <span>13691378773</span>
              </div>
              <div className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>&#x5317;&#x4EAC; · &#x6D77;&#x6DC0;</span>
              </div>
              <div className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
                <a href="https://github.com/Sylengmo" target="_blank" rel="noopener noreferrer">github.com/Sylengmo</a>
              </div>
            </div>
          </div>
          <div className="about__right">
            <div className="reveal about__intro">
              <p>{t("about_intro1")}</p>
            </div>
            <div className="reveal reveal-delay-1 about__intro">
              <p>{t("about_intro2")}</p>
            </div>
            <div className="reveal reveal-delay-2 about__education">
              <div className="about__edu-dot" />
              <div className="about__edu-info">
                <span className="about__edu-school">{t("about_edu_school")}</span>
                <span className="about__edu-major">{t("about_edu_major")}</span>
              </div>
            </div>
            <div className="reveal reveal-delay-3 about__stats">
              {stats.map(function(stat) {
                return (
                  <div key={stat.key} className="about__stat">
                    <span className="about__stat-value">
                      {stat.value}<span className="about__stat-suffix">{stat.suffix}</span>
                    </span>
                    <span className="about__stat-label">{t(stat.key)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
