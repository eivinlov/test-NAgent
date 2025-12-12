import { Link } from 'react-router-dom'
import { services } from '../data/content'

export default function Services() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">Services</p>
          <h1>Classification designed for digital-era vessels</h1>
          <p className="muted">
            From continuous compliance to cyber integrity, NAgent services blend field expertise with
            agentic automation so crews and yards stay ahead of the next inspection.
          </p>
        </div>
        <div className="chips">
          <span className="chip">Remote surveys</span>
          <span className="chip">Cyber drills</span>
          <span className="chip">Green corridors</span>
          <span className="chip">Digital twins</span>
        </div>
      </div>
      <div className="grid cards services-grid">
        {services.map((service) => (
          <div key={service.slug} className="card service-card">
            <div className="card-image" style={{ backgroundImage: `url(${service.image})` }} />
            <div className="card-body">
              <div className="card-tag">Agentic class</div>
              <h3>{service.title}</h3>
              <p className="muted">{service.description}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="meta">{service.metrics}</p>
              <Link className="text-link" to={`/services/${service.slug}`}>
                View details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
