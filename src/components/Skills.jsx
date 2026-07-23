import './Skills.css'

const skillCategories = [
  { title: 'AI 深度学习', cat: 'dl', icon: '&#x27E1;',
    skills: [{n:'PyTorch',l:90},{n:'BERT / Transformer',l:80},{n:'RAG 检索增强',l:85},{n:'AI Agent 开发',l:85},{n:'机器学习应用',l:80},{n:'PaddleOCR',l:75}] },
  { title: '安全与网络', cat: 'sec', icon: '&#x2318;',
    skills: [{n:'渗透测试',l:80},{n:'网络协议分析',l:85},{n:'NVMe-oF / RoCEv2',l:80},{n:'密码学',l:75},{n:'安全组网架构',l:80},{n:'漏洞分析',l:75}] },
  { title: '开发与工程', cat: 'dev', icon: '&#x26A1;',
    skills: [{n:'Java',l:85},{n:'Python',l:90},{n:'C++',l:80},{n:'软件测试',l:85},{n:'数据库设计',l:80},{n:'Git / CI',l:80}] },
  { title: '视觉与设计', cat: 'vis', icon: '&#x2726;',
    skills: [{n:'视觉设计',l:85},{n:'UI / 交互',l:80},{n:'设计系统',l:75},{n:'PPT / 文档',l:90},{n:'文案撰写',l:85},{n:'AI 辅助设计',l:85}] },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-label">个人优势</div>
        <div className="skills__header">
          <h2 className="section-title">跨领域能力矩阵</h2>
          <p className="section-subtitle">从 AI 深度学习到渗透测试，从软件开发到视觉设计，构建多维竞争力</p>
        </div>
        <div className="skills__grid">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="skill-card">
              <div className="skill-card__icon" dangerouslySetInnerHTML={{ __html: cat.icon }} />
              <h3 className="skill-card__title">{cat.title}</h3>
              <div className="skill-card__bars">
                {cat.skills.map((skill) => (
                  <div key={skill.n} className="skill-bar">
                    <div className="skill-bar__top">
                      <span className="skill-bar__name">{skill.n}</span>
                      <span className="skill-bar__level">{skill.l}%</span>
                    </div>
                    <div className="skill-bar__track">
                      <div className="skill-bar__fill" style={{ width: `${skill.l}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
