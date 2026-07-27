import "./Projects.css"
import bgImage from "../assets/bg3.jpeg"

const projects = [
  {
    title: "晟算凌空",
    subtitle: "一体化算力中心建设方案",
    tag: "国家级大创",
    description:
      "基于NVMe-oF与RoCEv2协议的存算分离底层架构，实现计算与存储节点物理解耦，端到端数据交互延时控制在10微秒以内。单节点稳定提供100万随机IOPS，集群读写带宽达56GB/s。",
    highlights: [
      "存算分离架构 · NVMe-oF / RoCEv2",
      "IPv6 动态地址编码 · 5\u00b5s 解析延迟",
      "EBOF 全闪集群 · 二级缓存架构",
      "全链路压力测试 · TCO 降低 40%+",
    ],
    tech: ["PyTorch", "Python", "NVMe-oF", "RoCEv2"],
  },
  {
    title: "青环",
    subtitle: "基于SRCR系统的新型AI营养师",
    tag: "省级大创",
    description:
      "基于SRCR三维核心架构与双轨训练框架，结合BERT与FAISS搭建膳食营养向量知识库与高效检索引擎。集成RAG检索增强生成与CoT思维链，实现个性化营养方案推荐。",
    highlights: [
      "SRCR 三维核心 · 双轨训练框架",
      "BERT + FAISS 向量知识库",
      "RAG 检索增强生成 · CoT 思维链",
      "PaddleOCR 体检报告提取",
    ],
    tech: ["PyTorch", "BERT", "FAISS", "RAG", "PaddleOCR"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section__bg projects__bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="section__overlay" />
      <div className="section__content container">
        <div className="reveal section-label">精选项目</div>
        <div className="reveal reveal-delay-1 projects__header">
          <h2 className="section-title">代表性工作</h2>
          <p className="section-subtitle">
            参与国家级与省级大学生创新项目，覆盖 AI 营养、算力架构等前沿领域
          </p>
        </div>
        <div className="projects__grid">
          {projects.map((project, i) => (
            <article key={project.title} className="reveal reveal-delay-2 project-card">
              <div className="project-card__bg" />
              <div className="project-card__content">
                <div className="project-card__header">
                  <span className="project-card__tag">{project.tag}</span>
                  <span className="project-card__number">0{i + 1}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
                <p className="project-card__description">{project.description}</p>
                <ul className="project-card__highlights">
                  {project.highlights.map((h) => (
                    <li key={h} className="project-card__highlight">
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-card__tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
