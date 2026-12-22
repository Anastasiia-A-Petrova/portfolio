import { useEffect, useState } from 'react'
import './styles/global.css'
import './styles/editorial.css'
import { translations } from './data/translations'
import { portfolioProjects } from './data/portfolioProjects'
import PortfolioProjectCard from './components/PortfolioProjectCard'
import Cyclops from './components/Cyclops'

function App() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('language') || 'en'
  )
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  )

  const t = translations[language]

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.lang = language
    localStorage.setItem('theme', theme)
  }, [theme, language])

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === 'en' ? 'ru' : 'en'
      localStorage.setItem('language', next)
      return next
    })
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="site editorial-site" id="top">
      <header className="navbar editorial-navbar">
        <a href="#top" className="brand" aria-label="Anastasiia Petrova — home">
          <span className="brand-mark"><Cyclops variant="logo" /></span>
          <span className="brand-copy">
            <strong>ANASTASIIA PETROVA</strong>
            <small>{t.brand}</small>
          </span>
        </a>

        <nav className="nav-links editorial-nav-links" aria-label="Main navigation">
          <a href="#work">{t.nav.work}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#toolkit">{t.nav.toolkit}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="nav-actions editorial-nav-actions">
          <button className="language-switch" onClick={toggleLanguage} type="button" aria-label="Change language">
            {language === 'en' ? 'RU' : 'EN'}
          </button>
          <button className="theme-switch" onClick={toggleTheme} type="button" aria-label={t.themeLabel}>
            {theme === 'light' ? '☾' : '☼'}
          </button>
        </div>
      </header>

      <main>
        <section className="hero editorial-hero">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-role">{t.hero.role}</p>
            <p className="hero-description">{t.hero.description}</p>

            <div className="hero-tags" aria-label={t.hero.focusLabel}>
              {t.hero.focus.map((item) => <span key={item}>{item}</span>)}
            </div>

            <div className="hero-actions">
              <a href="#work" className="button button-primary">{t.hero.projects} <span>↗</span></a>
              <a href="#contact" className="button button-secondary">{t.hero.contact}</a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-orbit hero-orbit-three" />
            <div className="hero-sun">
              <Cyclops variant="logo" />
            </div>
            <span className="hero-art-note hero-note-top">{t.hero.artTop}</span>
            <span className="hero-art-note hero-note-bottom">{t.hero.artBottom}</span>
            <span className="hero-coordinate">44°49' N<br />20°27' E</span>
          </div>

          <div className="hero-bottomline">
            <span>{t.hero.bottomLeft}</span>
            <a href="#what-i-do">{t.hero.scroll} ↓</a>
          </div>
        </section>

        <section id="what-i-do" className="section editorial-section what-section">
          <div className="section-heading editorial-section-heading">
            <p className="eyebrow">{t.what.eyebrow}</p>
            <h2>{t.what.title}</h2>
            <p className="section-lead">{t.what.intro}</p>
          </div>

          <div className="capabilities-grid">
            {t.what.items.map((item, index) => (
              <article className="capability-card" key={item.title}>
                <span className="capability-number">0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="capability-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section editorial-section work-section">
          <div className="section-heading editorial-section-heading work-heading">
            <div>
              <p className="eyebrow">{t.projects.eyebrow}</p>
              <h2>{t.projects.title}</h2>
            </div>
            <p className="section-lead">{t.projects.intro}</p>
          </div>

          <div className="showcase-grid">
            {portfolioProjects.map((project, index) => (
              <PortfolioProjectCard
                key={project.id}
                project={project}
                language={language}
                index={index}
              />
            ))}
          </div>
        </section>

        <section id="about" className="section editorial-section about-section">
          <div className="about-editorial-top">
            <div className="section-heading editorial-section-heading">
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.title}</h2>
            </div>
            <div className="about-copy">
              <p className="about-statement">{t.about.statement}</p>
              <p>{t.about.paragraphOne}</p>
              <p>{t.about.paragraphTwo}</p>
            </div>
          </div>

          <div className="about-bottom">
            <div className="about-note">
              <span className="eyebrow">{t.about.noteLabel}</span>
              <p>{t.about.note}</p>
            </div>
            <div className="about-principles">
              {t.about.principles.map((item, index) => (
                <div className="about-principle" key={item}>
                  <span>0{index + 1}</span>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="toolkit" className="section editorial-section toolkit-section">
          <div className="section-heading editorial-section-heading">
            <p className="eyebrow">{t.toolkit.eyebrow}</p>
            <h2>{t.toolkit.title}</h2>
            <p className="section-lead">{t.toolkit.intro}</p>
          </div>

          <div className="toolkit-list">
            {t.toolkit.groups.map((group, index) => (
              <div className="toolkit-row" key={group.title}>
                <span className="toolkit-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="toolkit-tags">
                  {group.items.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section editorial-section contact-section">
          <div className="contact-editorial">
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2>{t.contact.title}</h2>
            <p className="contact-description">{t.contact.description}</p>
            <div className="contact-actions">
              <a href="mailto:anastasiiapetrovam1@gmail.com" className="button button-primary">
                {t.contact.email} ↗
              </a>
              <a href="https://github.com/Anastasiia-A-Petrova" target="_blank" rel="noreferrer" className="button button-secondary">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/anastasiia-a-petrova" target="_blank" rel="noreferrer" className="button button-secondary">LinkedIn ↗</a>
              <a href="https://spb.hh.ru/resume/9a4a88cbff10f025ba0039ed1f504255545872" target="_blank" rel="noreferrer" className="button button-secondary">hh.ru ↗</a>
            </div>
          </div>
          <div className="contact-stamp" aria-hidden="true">
            <Cyclops variant="logo" />
            <span>LET'S<br />BUILD</span>
          </div>
        </section>
      </main>

      <footer className="footer editorial-footer">
        <span>© {new Date().getFullYear()} Anastasiia Petrova</span>
        <span>{t.brand}</span>
        <a href="#top">{t.footer} ↑</a>
      </footer>
    </div>
  )
}

export default App
