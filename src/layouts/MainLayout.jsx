import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1" style={{ animation: 'fadeIn 0.4s ease-out' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
