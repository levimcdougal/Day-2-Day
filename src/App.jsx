import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'

// Set this to false to restore the full website.
const SITE_LOCKED = true

function SiteLocked() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Website Unavailable'

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="site-locked" role="alert" aria-live="assertive">
      <div className="site-locked__content">
        <span className="site-locked__code">ERROR</span>
        <div className="site-locked__rule" aria-hidden="true" />
        <h1>Website unavailable</h1>
      </div>
    </main>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function RevealOnScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    const targets = document.querySelectorAll(
      '.section, .page-hero, .cta-banner, .hours-banner, .hero, .footer'
    )

    targets.forEach(el => {
      el.classList.remove('revealed')
      el.classList.add('reveal-ready')
    })

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}

export default function App() {
  if (SITE_LOCKED) {
    return <SiteLocked />
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <RevealOnScroll />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
