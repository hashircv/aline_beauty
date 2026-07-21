import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/spa-hero.png'
import mobileHeroImage from '../assets/spa-hero-mobile.png'
import treatmentImage from '../assets/spa-treatment.png'
import beautyImage from '../assets/service-acne-facial.png'
import massageImage from '../assets/service-head-massage.png'
import hairImage from '../assets/service-hair-styling-premium.png'
import { sharedServices } from '../config/branches'

const serviceImages = [massageImage, beautyImage, hairImage]
const servicePaths = ['/services/massage-therapy', '/services/facials-and-beauty-care', '/services/hair-care']

export default function HomePage() {
  return <>
    <section className="hero home-hero">
      <picture className="hero-media"><source media="(max-width: 760px)" srcSet={mobileHeroImage} /><img src={heroImage} alt="Serene luxury spa interior" fetchPriority="high" /></picture>
      <div className="hero-shade" />
      <motion.div className="hero-content" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>
        <p className="eyebrow">Alines Beauty Care & Spa · Goa & Mumbai</p>
        <h1>Time, made<br /><em>for you.</em></h1>
        <p className="hero-copy">Restorative massages, beauty rituals and expert hair care—delivered with calm attention to every detail.</p>
        <div className="hero-buttons"><Link className="button button-light" to="/book">Plan your visit <ArrowRight size={15} /></Link><Link className="text-link hero-secondary-link" to="/services">Explore services <span>→</span></Link></div>
      </motion.div>
      <div className="hero-scroll-cue" aria-hidden="true"><span />Scroll to explore</div>
    </section>

    <section className="intro section home-intro"><p className="eyebrow">A considered pause</p><h2>Wellness that feels<br /><em>entirely personal.</em></h2><p>From restorative massage and beauty rituals to expert hair care, every appointment is shaped around your needs.</p></section>

    <section className="services section home-services"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Care for every<br /><em>kind of day.</em></h2></div><Link to="/services" className="text-link">View all services <span>→</span></Link></div><div className="service-grid">{sharedServices.map((service, index) => <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .08 }} className="service-card" key={service.name}><Link to={servicePaths[index]} aria-label={`Explore ${service.name}`}><img src={serviceImages[index]} alt="" loading="lazy" /></Link><span>{service.icon}</span><h3>{service.name}</h3><p>{service.detail}</p><Link to={servicePaths[index]}>Explore <ArrowRight size={14} /></Link></motion.article>)}</div></section>

    <section className="experience home-experience"><div className="experience-image"><img src={treatmentImage} alt="Calm spa treatment room" loading="lazy" /></div><div className="experience-copy"><p className="eyebrow">The Alines experience</p><h2>Take the time<br />you <em>need.</em></h2><p>Step into a calm, welcoming space designed to help you reset. We pair skilled technique with quality products and genuinely attentive service.</p><Link to="/about" className="text-link">Discover our approach <span>→</span></Link></div></section>
  </>
}
