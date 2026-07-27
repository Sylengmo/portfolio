import "./About.css"
import bgImage from "../assets/bg2.jpeg"

const stats = [
  { value: "2", label: "国家级项目", suffix: "+" },
  { value: "4", label: "省级奖项", suffix: "+" },
  { value: "15", label: "专业排名", suffix: "%" },
  { value: "2", label: "参赛经验", suffix: "年" },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section__bg about__bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="section__overlay" />
      <div className="section__content about__content container">
        <div className="about__grid">
          <div className="about__left">
            <div className="reveal section-label">关于我</div>
            <h2 className="reveal reveal-delay-1 section-title about__title">
              AI 安全 &times; 深度学习<br />
              交叉领域探索者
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
                <span>北京 · 海淀</span>
              </div>
              <div className="about__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
                <a href="https://github.com/Sylengmo" target="_blank" rel="noopener noreferrer">github.com/Sylengmo</a>
              </div>
            </div>
          </div>

          <div className="about__right">
            <div className="reveal about__intro">
              <p>
                北京信息科技大学信息安全专业本科生，GPA 3.3/4.0，专业排名前 15%。
                作为一名对技术与设计充满热情的开发者，我专注于 <span className="about__highlight">AI 深度学习</span>、
                <span className="about__highlight">渗透测试</span> 与 <span className="about__highlight">视觉设计</span> 三个领域的交叉实践。
              </p>
            </div>
            <div className="reveal reveal-delay-1 about__intro">
              <p>
                曾参与国家级大学生创新项目「晟算凌空——基于存算分离架构的一体化算力中心建设方案」与省级项目「青环——基于SRCR系统的新型AI营养师」，
                负责核心开发与系统测试。具备 Java、Python、C++ 等多语言开发能力，熟悉软件测试流程与 AI Agent 开发。
              </p>
            </div>

            <div className="reveal reveal-delay-2 about__education">
              <div className="about__edu-dot" />
              <div className="about__edu-info">
                <span className="about__edu-school">北京信息科技大学</span>
                <span className="about__edu-major">信息安全 · 本科 · 2024 - 至今</span>
              </div>
            </div>

            <div className="reveal reveal-delay-3 about__stats">
              {stats.map((stat) => (
                <div key={stat.label} className="about__stat">
                  <span className="about__stat-value">
                    {stat.value}<span className="about__stat-suffix">{stat.suffix}</span>
                  </span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
