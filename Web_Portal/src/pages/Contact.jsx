export default function Contact() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Talk with the NAgent team</h1>
          <p className="muted">
            Reach out for a demo, a readiness sprint, or urgent operational support. We keep global
            teams online so you can reach us any time.
          </p>
        </div>
        <div className="chips">
          <span className="chip">Ops desk: ops@nagent.io</span>
          <span className="chip">Talent: careers@nagent.io</span>
          <span className="chip">Media: press@nagent.io</span>
        </div>
      </div>

      <div className="panel contact-panel">
        <form className="form">
          <div className="form-row">
            <label>
              Name
              <input type="text" placeholder="Captain Ada Hansen" />
            </label>
            <label>
              Company
              <input type="text" placeholder="Northern Offshore" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Email
              <input type="email" placeholder="you@company.com" />
            </label>
            <label>
              Region
              <select defaultValue="">
                <option value="" disabled>
                  Choose region
                </option>
                <option>EMEA</option>
                <option>Americas</option>
                <option>APAC</option>
              </select>
            </label>
          </div>
          <label>
            What do you need?
            <textarea rows={4} placeholder="Remote survey sprint for AHTS fleet..." />
          </label>
          <div className="form-actions">
            <button type="button" className="primary-btn">
              Send request
            </button>
            <p className="muted">We respond within one business day.</p>
          </div>
        </form>
        <div className="contact-card">
          <h3>Direct lines</h3>
          <p className="muted">
            Bergen +47 55 12 90 00
            <br />
            Singapore +65 6408 9000
            <br />
            Houston +1 346 555 9000
          </p>
          <h4>Offices</h4>
          <p className="muted">
            Lars Hilles Gate 30, Bergen
            <br />
            Mapletree Business City, Singapore
            <br />
            1200 Smith St, Houston
          </p>
          <div className="card-tag">24/7 operations desk</div>
        </div>
      </div>
    </div>
  )
}
