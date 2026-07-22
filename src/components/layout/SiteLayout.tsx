import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import logoImage from '../../assets/alines-logo.jpg'
import { BranchActionDialog, type ContactAction } from '../../features/branch/BranchActionDialog'
import { useBranch } from '../../features/branch/BranchContext'

const navigation = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/journal', 'Updates'], ['/offers', 'Offers'], ['/contact', 'Contact']] as const

export function SiteLayout() {
  const { branch, branches } = useBranch()
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactAction, setContactAction] = useState<ContactAction | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 8)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  if (!branch) return null

  return <div className="site-shell">
    <header className={isScrolled ? 'header header-scrolled' : 'header'}>
      <Link to="/" className="brand"><img src={logoImage} alt="Alines Beauty Care & Spa" /><span>ALINES<small>BEAUTY CARE & SPA</small></span></Link>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {navigation.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="header-actions"><Link className="button button-dark header-cta" to="/book">Book now</Link><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button></div>
    </header>
    <main><Outlet /></main>
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro"><Link className="brand footer-brand" to="/"><img src={logoImage} alt="" /><span>ALINES<small>BEAUTY CARE & SPA</small></span></Link><p>Thoughtful beauty, wellness and spa care in Goa and Mumbai.</p><Link to="/book" className="footer-book">Plan your visit <span>→</span></Link></div>
        <nav aria-label="Footer navigation"><p>Explore</p><Link to="/services">Services</Link><Link to="/about">Our approach</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></nav>
        <div className="footer-locations"><p>Our locations</p>{branches.map((item) => <a key={item.id} href={`https://www.google.com/maps?q=${item.coordinates.latitude},${item.coordinates.longitude}`} target="_blank" rel="noreferrer"><span className="footer-location-copy"><b>{item.name}</b><small><MapPin size={13} aria-hidden="true" />{item.shortName}</small></span><em>View on map ↗</em></a>)}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Alines Beauty Care & Spa</span><span>Goa · Mumbai</span><Link to="/contact">Contact the team →</Link></div>
    </footer>
    <div className="quick-actions"><button onClick={() => setContactAction('call')}><Phone size={19} />Call</button><button onClick={() => setContactAction('whatsapp')}><MessageCircle size={19} />WhatsApp</button></div>
    <BranchActionDialog action={contactAction} onClose={() => setContactAction(null)} />
  </div>
}
