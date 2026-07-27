import { useEffect, useState } from "react"
import "./Hero.css"
import bgImage from "../assets/bg1.jpeg"

export default function Hero() {
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="section hero">
      <div className="section__bg hero__bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="section__overlay hero__overlay" />
      <div className="section__content hero__content container">
        <div className={`hero__inner ${textVisible ? "hero__inner--visible" : ""}`}>
          <div className="reveal hero__badge">
            <span className="hero__badge-dot" />
            AI深度学习 · 渗透测试 · 视觉设计
          </div>
          <h1 className="hero__title">
            <span className="hero__title-line hero__title-line--main">Sy冷漠</span>
            <span className="hero__title-line hero__title-line--sub">
              探索 <span className="hero__accent">AI</span> 与{" "}
              <span className="hero__accent">安全</span> 的交叉领域
            </span>
          </h1>
          <p className="reveal reveal-delay-1 hero__desc">
            信息安全专业本科生 · 国家级大创核心开发
            <br />
            构建有深度的技术方案
          </p>
          <div className="reveal reveal-delay-2 hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              查看项目 <span className="hero__btn-arrow">&rarr;</span>
            </a>
            <a href="#contact" className="hero__btn hero__btn--outline">
              联系我
            </a>
          </div>
        </div>
        <div className="reveal reveal-delay-3 hero__scroll">
          <span className="hero__scroll-text">向下滚动</span>
          <div className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}
