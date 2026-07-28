import { useI18n } from "../i18n/I18nContext"
import "./Projects.css"
import bgImage from "../assets/bg3.webp"

const projectKeys = [
  {
    title: "project_1_title", subtitle: "project_1_sub", tag: "project_tag1",
    desc: "project_1_desc",
    highlights: [
      "存算分离架构 \u00b7 NVMe-oF / RoCEv2",
      "IPv6 动态地址编码 \u00b7 5µs 解析延迟",
      "EBOF 全闪集群 \u00b7 二级缓存架构",
      "全链路压力测试 \u00b7 TCO 降低 40%+"
    ],
    tech: ["PyTorch", "Python", "NVMe-oF", "RoCEv2"],
  },
  {
    title: "project_2_title", subtitle: "project_2_sub", tag: "project_tag2",
    desc: "project_2_desc",
    highlights: [
      "SRCR 三维核心 \u00b7 双轨训练框架",
      "BERT + FAISS 向量知识库",
      "RAG 检索增强生成 \u00b7 CoT 思维链",
      "PaddleOCR 体检报告提取"
    ],
    tech: ["PyTorch", "BERT", "FAISS", "RAG", "PaddleOCR"],
  }
]

export default function Projects() {
  var { t } = useI18n()

  return (
    <section id="projects" className="section projects">
      <div className="section__bg projects__bg" style={{ backgroundImage: "url(" + bgImage + ")" }} />
      <div className="section__overlay" />
      <div className="section__content container">
        <div className="reveal section-label">{t("projects_label")}</div>
        <div className="reveal reveal-delay-1 projects__header">
          <h2 className="section-title">{t("projects_title")}</h2>
          <p className="section-subtitle">{t("projects_subtitle")}</p>
        </div>
        <div className="projects__grid">
          {projectKeys.map(function(proj, i) {
            return (
              <article key={i} className="reveal reveal-delay-2 project-card">
                <div className="project-card__bg" />
                <div className="project-card__content">
                  <div className="project-card__header">
                    <span className="project-card__tag">{t(proj.tag)}</span>
                    <span className="project-card__number">0{i + 1}</span>
                  </div>
                  <h3 className="project-card__title">{t(proj.title)}</h3>
                  <p className="project-card__subtitle">{t(proj.subtitle)}</p>
                  <p className="project-card__description">{t(proj.desc)}</p>
                  <ul className="project-card__highlights">
                    {proj.highlights.map(function(h) {
                      return <li key={h} className="project-card__highlight">{h}</li>;
                    })}
                  </ul>
                  <div className="project-card__tech">
                    {proj.tech.map(function(tag) {
                      return <span key={tag} className="project-card__tech-tag">{tag}</span>;
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  )
}
