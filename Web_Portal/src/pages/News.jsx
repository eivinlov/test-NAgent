import { Link } from 'react-router-dom'
import { newsItems } from '../data/content'

export default function News() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">News</p>
          <h1>Dispatches from the NAgent network</h1>
          <p className="muted">
            Launches, customer results, and field notes from fleets using agentic workflows for class,
            cyber, and green corridors.
          </p>
        </div>
      </div>
      <div className="grid cards">
        {newsItems.map((item) => (
          <div key={item.slug} className="card">
            <div className="card-tag">{item.category}</div>
            <h3>{item.title}</h3>
            <p className="muted">{item.summary}</p>
            <div className="meta">
              <span>{item.date}</span>
              <span>•</span>
              <span>{item.readTime}</span>
            </div>
            <Link className="text-link" to={`/news/${item.slug}`}>
              Read article →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
