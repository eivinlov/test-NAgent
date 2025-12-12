import { Link } from 'react-router-dom'
import { jobs } from '../data/content'

export default function Jobs() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">Careers</p>
          <h1>Build the agentic backbone of maritime operations</h1>
          <p className="muted">
            We are hiring engineers, surveyors, cyber analysts, and product leaders who want to pair
            maritime rigor with modern AI systems.
          </p>
        </div>
        <Link className="ghost-btn" to="/contact">
          Talk to talent
        </Link>
      </div>

      <div className="grid cards">
        {jobs.map((job) => (
          <div key={job.slug} className="card">
            <div className="meta">
              <span>{job.location}</span>
              <span>•</span>
              <span>{job.type}</span>
            </div>
            <h3>{job.title}</h3>
            <p className="muted">{job.summary}</p>
            <ul className="list">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="text-link" to="/contact">
              Apply with talent →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
