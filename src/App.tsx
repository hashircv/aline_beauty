import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useBranch } from './features/branch/BranchContext'
import { SiteLayout } from './components/layout/SiteLayout'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ServiceCategoryPage = lazy(() => import('./pages/ServiceCategoryPage'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'))
const OffersPage = lazy(() => import('./pages/OffersPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const JournalPage = lazy(() => import('./pages/JournalPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const BookingPage = lazy(() => import('./pages/BookingPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }) }, [pathname])
  return null
}

function App() {
  const { branch } = useBranch()
  useEffect(() => {
    if (!branch) return
    document.title = `${branch.name} | ${branch.shortName}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', `Beauty, wellness and spa services at ${branch.name} in ${branch.shortName}.`)
  }, [branch])
  return <Suspense fallback={<div className="page-loading">Loading your experience…</div>}><ScrollToTop /><Routes><Route element={<SiteLayout />}><Route index element={<HomePage />} /><Route path="about" element={<AboutPage />} /><Route path="services" element={<ServicesPage />} /><Route path="services/:categorySlug" element={<ServiceCategoryPage />} /><Route path="services/:categorySlug/:serviceSlug" element={<ServiceDetailPage />} /><Route path="gallery" element={<GalleryPage />} /><Route path="journal" element={<JournalPage />} /><Route path="offers" element={<OffersPage />} /><Route path="contact" element={<ContactPage />} /><Route path="book" element={<BookingPage />} /></Route></Routes></Suspense>
}
export default App
