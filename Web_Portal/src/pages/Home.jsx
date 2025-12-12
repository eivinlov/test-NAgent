import { Link } from 'react-router-dom'
import { highlights, services, newsItems, jobs, testimonials } from '../data/content'

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Maritime classification, reimagined</p>
          <h1>
            Agentic workflows that keep your fleet compliant, cyber-secure, and always ready to sail.
          </h1>
          <p className="lede">
            NAgent blends class expertise with AI agents that ingest evidence, orchestrate stakeholders,
            and deliver sub-hour approvals. Digital class, remote surveys, cyber integrity, and
            emissions intelligence—packaged for crews who need answers fast.
          </p>
          <div className="hero-actions">
            <Link className="primary-btn" to="/services">
              Explore services
            </Link>
            <Link className="ghost-btn" to="/contact">
              Book a demo call
            </Link>
          </div>
          <div className="chips">
            <span className="chip">Live class dashboards</span>
            <span className="chip">Predictive maintenance</span>
            <span className="chip">IEC 62443 cyber drills</span>
          </div>
        </div>
        <div className="hero-panel">
          <div className="halo" />
          <div className="radar">
            <div className="radar-sweep" />
            <div className="radar-dot" style={{ top: '18%', left: '24%' }} />
            <div className="radar-dot" style={{ top: '55%', left: '72%' }} />
            <div className="radar-dot" style={{ top: '70%', left: '36%' }} />
          </div>
          <div className="metric-card">
            <div className="metric-number">14k+</div>
            <div className="metric-label">Remote surveys cleared</div>
          </div>
          <div className="metric-card secondary">
            <div className="metric-number">38 min</div>
            <div className="metric-label">Avg. approval time</div>
          </div>
        </div>
      </section>

      <section className="panel stats">
        {highlights.map((item) => (
          <div key={item.label} className="stat">
            <div className="stat-value">{item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Built for ship owners, yards, and offshore operators</h2>
            <p className="muted">
              A full stack of class services—from digital compliance to cyber integrity—delivered with
              transparent evidence and agentic speed.
            </p>
          </div>
          <Link to="/services" className="ghost-btn">
            View all services
          </Link>
        </div>
        <div className="grid cards">
          {services.slice(0, 3).map((service) => (
            <div key={service.slug} className="card">
              <div className="card-tag">Class + AI</div>
              <h3>{service.title}</h3>
              <p className="muted">{service.summary}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              <Link className="text-link" to={`/services/${service.slug}`}>
                See how it works →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Agentic flow</p>
            <h2>Evidence in, approvals out</h2>
            <p className="muted">
              Our workflow agents keep crews, yards, charterers, and regulators aligned without endless
              email threads.
            </p>
          </div>
        </div>
        <div className="flow-grid">
          {[
            {
              title: 'Ingest & verify',
              body: 'Edge kits collect sensor data, video, and documents; CV checks verify authenticity.',
            },
            {
              title: 'Reason & simulate',
              body: 'Agents run class rules, simulate failure scenarios, and draft interpretations with rationale.',
            },
            {
              title: 'Orchestrate stakeholders',
              body: 'Secure data rooms expose the right evidence to the right parties with audit trails.',
            },
            {
              title: 'Decide & deliver',
              body: 'Approvals, advisories, and certificates are issued with traceable signatures and SLAs.',
            },
          ].map((step, idx) => (
            <div key={step.title} className="flow-card">
              <div className="step">{`0${idx + 1}`}</div>
              <h3>{step.title}</h3>
              <p className="muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Latest from NAgent</p>
            <h2>News and dispatches</h2>
          </div>
          <Link to="/news" className="ghost-btn">
            All news
          </Link>
        </div>
        <div className="grid cards">
          {newsItems.slice(0, 3).map((item) => (
            <div key={item.slug} className="card">
              <div className="card-tag">{item.category}</div>
              <h3>{item.title}</h3>
              <p className="muted">{item.summary}</p>
              <div className="meta">
                <span>{item.date}</span>
                <span>•</span>
                <span>{item.readTime} read</span>
              </div>
              <Link className="text-link" to={`/news/${item.slug}`}>
                Read more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Careers</p>
            <h2>Join the bridge between class and AI</h2>
          </div>
          <Link to="/jobs" className="ghost-btn">
            Open roles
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
              <Link className="text-link" to="/contact">
                Talk to talent →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-header">
          <div>
            <p className="eyebrow">What operators say</p>
            <h2>Trusted by fleets in harsh and busy waters</h2>
          </div>
        </div>
        <div className="grid cards">
          {testimonials.map((item) => (
            <div key={item.name} className="card">
              <p className="quote">“{item.quote}”</p>
              <p className="muted">
                {item.name} — {item.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta panel">
        <div>
          <p className="eyebrow">Ready to move faster?</p>
          <h2>Book a live walkthrough with our survey and cyber teams.</h2>
          <p className="muted">
            Show us your fleet profile and port rotation—we will tailor a plan in under a week.
          </p>
        </div>
        <div className="cta-actions">
          <Link className="primary-btn" to="/contact">
            Talk to an expert
          </Link>
          <Link className="ghost-btn" to="/login">
            Client login
          </Link>
        </div>
      </section>
    </div>
  )
}
