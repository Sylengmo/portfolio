import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__bg" />
      <div className="contact__inner">
        <div className="contact__top">
          <div className="section-label">&#x8054;&#x7CFB;&#x65B9;&#x5F0F;</div>
          <h2 className="contact__title">
            &#x4E00;&#x8D77;&#x63A2;&#x7D22;<br />
            <span className="contact__title-accent">AI &#x4E0E;&#x5B89;&#x5168;&#x7684;&#x672A;&#x6765;</span>
          </h2>
          <p className="contact__intro">
            &#x5982;&#x679C;&#x4F60;&#x5BF9; AI &#x5B89;&#x5168;&#x3001;&#x6DF1;&#x5EA6;&#x5B66;&#x4E60;&#x6216;&#x6E17;&#x900F;&#x6D4B;&#x8BD5;&#x611F;&#x5174;&#x8DA3;&#xFF0C;&#x6216;&#x8005;&#x6709;&#x5408;&#x4F5C;&#x610F;&#x5411;&#xFF0C;&#x6B22;&#x8FCE;&#x968F;&#x65F6;&#x8054;&#x7CFB;&#x6211;&#x3002;
          </p>
        </div>

        <div className="contact__methods">
          <a href="mailto:2379269864@qq.com" className="contact__method">
            <span className="contact__method-icon">&#x2709;</span>
            <span className="contact__method-label">&#x90AE;&#x7BB1;</span>
            <span className="contact__method-value">2379269864@qq.com</span>
          </a>
          <a href="tel:13691378773" className="contact__method">
            <span className="contact__method-icon">&#x1F4DE;</span>
            <span className="contact__method-label">&#x7535;&#x8BDD;</span>
            <span className="contact__method-value">13691378773</span>
          </a>
          <a href="https://github.com/Sylengmo" target="_blank" rel="noopener noreferrer" className="contact__method">
            <span className="contact__method-icon">&#x2328;</span>
            <span className="contact__method-label">GitHub</span>
            <span className="contact__method-value">github.com/Sylengmo</span>
          </a>
        </div>

        <footer className="contact__footer">
          <div className="contact__footer-line" />
          <div className="contact__footer-info">
            <span>&copy; 2026 Sy冷漠</span>
            <span className="contact__footer-dot">&#xB7;</span>
            <span>&#x5317;&#x4EAC; &#xB7; &#x6D77;&#x6DC0;</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
