import { Link, useParams, Navigate } from 'react-router-dom'
import { services } from '../data/content'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return <Navigate to="/services" replace />
  }

  return (
    <div className="page">
      <div className="detail-hero">
        <div>
          <p className="eyebrow">Service</p>
          <h1>{service.title}</h1>
          <p className="lede">{service.description}</p>
          <div className="tags">
            {service.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
          <div className="meta">{service.metrics}</div>
          <div className="hero-actions">
            <Link className="primary-btn" to="/contact">
              Talk with class lead
            </Link>
            <Link className="ghost-btn" to="/jobs">
              Join this team
            </Link>
          </div>
        </div>
        <div className="detail-visual" style={{ backgroundImage: `url(${service.image})` }} />
      </div>

      <div className="section panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">What we deliver</p>
            <h2>Outputs you can hand to crews, yards, and regulators</h2>
          </div>
        </div>
        <div className="grid cards">
          {service.deliverables.map((item) => (
            <div key={item} className="card">
              <h3>{item.split(' ')[0]}</h3>
              <p className="muted">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="panel detail-footer">
        <div>
          <p className="eyebrow">Engagement</p>
          <h2>Starts with a readiness sprint</h2>
          <p className="muted">
            We map your fleet profile, ports, and upcoming inspections. Agents are deployed within
            days, and you get a live dashboard with your first playbooks in week one.
          </p>
        </div>
        <div className="cta-actions">
          <Link className="primary-btn" to="/contact">
            Schedule kickoff
          </Link>
          <Link className="ghost-btn" to="/services">
            Back to services
          </Link>
        </div>
      </div>
    </div>
  )
}
