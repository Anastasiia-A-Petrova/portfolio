import { useState } from 'react'

function PortfolioProjectCard({ project, language, index }) {
  const [expanded, setExpanded] = useState(false)
  const [activePreview, setActivePreview] = useState(0)
  const previews = project.previews || []
  const hasPreviews = previews.length > 0
  const isFeatured = Boolean(project.featured)

  const changePreview = (direction) => {
    setActivePreview((current) => {
      if (direction === 'next') return (current + 1) % previews.length
      return (current - 1 + previews.length) % previews.length
    })
  }

  return (
    <article className={'showcase-card' + (isFeatured ? ' showcase-card-featured' : '')}>
      <div className="showcase-visual">
        {hasPreviews ? (
          <>
            <img
              key={previews[activePreview]}
              src={import.meta.env.BASE_URL + previews[activePreview]}
              alt={project.title[language] + ' — project screenshot'}
              className="showcase-image"
              loading={index > 1 ? 'lazy' : 'eager'}
            />
            {previews.length > 1 && (
              <div className="showcase-gallery-controls">
                <button type="button" onClick={() => changePreview('previous')} aria-label={language === 'ru' ? 'Предыдущее изображение' : 'Previous screenshot'}>←</button>
                <span>{String(activePreview + 1).padStart(2, '0')} / {String(previews.length).padStart(2, '0')}</span>
                <button type="button" onClick={() => changePreview('next')} aria-label={language === 'ru' ? 'Следующее изображение' : 'Next screenshot'}>→</button>
              </div>
            )}
          </>
        ) : (
          <div className="showcase-placeholder">
            <span className="placeholder-label">{language === 'ru' ? 'ВИЗУАЛЬНЫЙ ОБЗОР' : 'VISUAL OVERVIEW'}</span>
            <span className="placeholder-title">{project.title[language]}</span>
            <span className="placeholder-caption">{language === 'ru' ? 'СКРИНШОТЫ БУДУТ ДОБАВЛЕНЫ' : 'SCREENSHOTS TO BE ADDED'}</span>
            <span className="placeholder-index">0{index + 1}</span>
          </div>
        )}
        <span className="showcase-category">{project.category[language]}</span>
      </div>

      <div className="showcase-content">
        <div className="showcase-meta">
          <span>0{index + 1} / SELECTED WORK</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title[language]}</h3>
        <p className="showcase-description">{project.description[language]}</p>

        <div className="showcase-tech">
          {project.technologies.slice(0, isFeatured ? 6 : 5).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <button
          type="button"
          className="showcase-expand"
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
        >
          {expanded
            ? (language === 'ru' ? 'Свернуть детали' : 'Close details')
            : (language === 'ru' ? 'Подробнее о проекте' : 'More about the project')}
          <span>{expanded ? '−' : '+'}</span>
        </button>

        {expanded && (
          <div className="showcase-details">
            <div>
              <span className="detail-label">{language === 'ru' ? 'О ПРОЕКТЕ' : 'OVERVIEW'}</span>
              <p>{project.overview[language]}</p>
            </div>
            <div>
              <span className="detail-label">{language === 'ru' ? 'МОЙ ВКЛАД' : 'MY CONTRIBUTION'}</span>
              <p>{project.contribution[language]}</p>
            </div>
            <div className="showcase-links">
              {(project.links || []).map((link) => (
                <a href={link.url} key={link.url} target="_blank" rel="noreferrer">
                  {link.label[language]} ↗
                </a>
              ))}
              {project.private && (
                <span className="private-note">{language === 'ru' ? 'Исходный код не опубликован' : 'Source code is not public'}</span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default PortfolioProjectCard
