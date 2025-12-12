import { Link, Navigate, useParams } from 'react-router-dom'
import { newsItems } from '../data/content'

export default function NewsDetail() {
  const { slug } = useParams()
  const article = newsItems.find((item) => item.slug === slug)

  if (!article) {
    return <Navigate to="/news" replace />
  }

  return (
    <div className="page">
      <div className="detail-hero">
        <div>
          <p className="eyebrow">News · {article.category}</p>
          <h1>{article.title}</h1>
          <p className="muted">
            {article.date} · {article.readTime}
          </p>
          <p className="lede">{article.summary}</p>
          <div className="hero-actions">
            <Link className="ghost-btn" to="/news">
              Back to news
            </Link>
            <Link className="primary-btn" to="/contact">
              Talk to press
            </Link>
          </div>
        </div>
      </div>
      <div className="panel">
        <div className="article">
          {article.content.map((paragraph) => (
            <p key={paragraph} className="muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
