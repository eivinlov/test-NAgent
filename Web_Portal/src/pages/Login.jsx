export default function Login() {
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <p className="eyebrow">Client login</p>
          <h1>Access the NAgent portal</h1>
          <p className="muted">
            Enter your credentials to access live class dashboards, remote survey sessions, and secure
            document rooms.
          </p>
        </div>
      </div>

      <div className="panel login-panel">
        <form className="form">
          <label>
            Email
            <input type="email" placeholder="you@fleet.com" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary-btn">
              Sign in
            </button>
            <p className="muted">Need access? Contact your NAgent engagement lead.</p>
          </div>
        </form>
        <div className="login-aside">
          <h3>Security first</h3>
          <ul className="list">
            <li>Multi-factor authentication enforced for all clients</li>
            <li>Per-fleet data isolation with audit trails</li>
            <li>Support for SSO with Okta, Azure AD, or custom IdP</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
