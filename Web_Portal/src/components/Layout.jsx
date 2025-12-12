import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navigation from './Navigation'

export default function Layout() {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
