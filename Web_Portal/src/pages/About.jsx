export default function About() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">About</p>
          <h1>NAgent is the classification society built for autonomous, connected fleets.</h1>
          <p className="muted">
            Founded by maritime surveyors and AI engineers, NAgent operates from Bergen, Singapore,
            Houston, and Piraeus. We are obsessed with reducing friction for crews, shipyards, and
            regulators while keeping safety and cyber integrity uncompromised.
          </p>
        </div>
      </div>

      <div className="panel">
        <h2>What we believe</h2>
        <div className="grid cards">
          {[
            {
              title: 'Evidence-first decisions',
              body: 'All approvals and advisories are backed by transparent, tamper-evident evidence chains.',
            },
            {
              title: 'Humans on the loop',
              body: 'Agents accelerate work; human experts guide strategy, interpret context, and sign off.',
            },
            {
              title: 'Global by default',
              body: 'We operate across time zones with mirrored teams so fleets stay moving around the clock.',
            },
          ].map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p className="muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Leadership</h2>
        <div className="grid cards">
          {[
            {
              name: 'Ingrid Aas',
              role: 'Chief Surveyor',
              note: '20 years in offshore class, led Arctic DP assessments and remote survey programs.',
            },
            {
              name: 'Mikael Sørensen',
              role: 'CTO',
              note: 'Built agentic platforms for critical infrastructure; advocates for explainable AI at sea.',
            },
            {
              name: 'Camila Duarte',
              role: 'Head of Cyber Integrity',
              note: 'Former OT incident commander; architected IEC 62443 programs for LNG fleets.',
            },
          ].map((leader) => (
            <div key={leader.name} className="card">
              <h3>{leader.name}</h3>
              <p className="meta">{leader.role}</p>
              <p className="muted">{leader.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="panel detail-footer">
        <div>
          <p className="eyebrow">Approach</p>
          <h2>Class rigor with startup speed</h2>
          <p className="muted">
            We ship continuously, we test in the toughest waters, and we keep regulators in the loop.
            Your crews get clearer guidance, your assets spend less time idle, and your partners see
            the data that matters.
          </p>
        </div>
      </div>
    </div>
  )
}
