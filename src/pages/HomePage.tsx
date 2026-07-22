import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import bannerOne from '../assets/goa-banner-01.jpg'
import bannerTwo from '../assets/goa-banner-02.jpg'
import bannerThree from '../assets/goa-banner-03.jpg'
import bannerFour from '../assets/goa-banner-04.jpg'
import bannerFive from '../assets/goa-banner-05.jpg'
import bannerSix from '../assets/goa-banner-06.jpg'
import treatmentImage from '../assets/spa-treatment.png'
import beautyImage from '../assets/service-acne-facial.png'
import massageImage from '../assets/service-head-massage.png'
import hairImage from '../assets/service-hair-styling-premium.png'
import { sharedServices } from '../config/branches'

const serviceImages = [massageImage, beautyImage, hairImage]
const servicePaths = ['/services/massage-therapy', '/services/facials-and-beauty-care', '/services/hair-care']
const heroBanners = [bannerOne, bannerTwo, bannerThree, bannerFour, bannerFive, bannerSix]

export default function HomePage() {
  const navigate = useNavigate()
  const [activeBanner, setActiveBanner] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setActiveBanner((current) => (current + 1) % heroBanners.length), 5500)
    return () => window.clearInterval(timer)
  }, [])

  return <>
    <section className="hero home-hero">
      <div className="hero-media" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={activeBanner}
            src={heroBanners[activeBanner]}
            alt=""
            fetchPriority="high"
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </AnimatePresence>
      </div>
      <div className="hero-shade" />
      <motion.div className="hero-content" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: 'easeOut' }}>
        <p className="eyebrow">Alines Beauty Care & Spa <span className="hero-locations">· Goa & Mumbai</span></p>
        <h1>Time, made<br /><em>for you.</em></h1>
        <p className="hero-copy">Restorative massages, beauty rituals and expert hair care—delivered with calm attention to every detail.</p>
        <div className="hero-buttons"><Link className="button button-light" to="/book">Plan your visit <ArrowRight size={15} /></Link><Link className="text-link hero-secondary-link" to="/services">Explore services <span>→</span></Link></div>
      </motion.div>
      <div className="hero-pagination" role="group" aria-label="Home banner slides">
        {heroBanners.map((_, index) => <button key={index} className={activeBanner === index ? 'is-active' : ''} type="button" onClick={() => setActiveBanner(index)} aria-label={`Show banner ${index + 1}`} aria-current={activeBanner === index ? 'true' : undefined} />)}
      </div>
      <div className="hero-scroll-cue" aria-hidden="true"><span />Scroll to explore</div>
    </section>

    <section className="intro section home-intro"><p className="eyebrow">A considered pause</p><h2>Wellness that feels<br /><em>entirely personal.</em></h2><p>From restorative massage and beauty rituals to expert hair care, every appointment is shaped around your needs.</p></section>

    <section className="services section home-services"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Care for every<br /><em>kind of day.</em></h2></div><Link to="/services" className="text-link">View all services <span>→</span></Link></div><div className="service-grid">{sharedServices.map((service, index) => <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .08 }} className="service-card card-clickable" key={service.name} role="link" tabIndex={0} onClick={() => navigate(servicePaths[index])} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigate(servicePaths[index]) } }}><Link to={servicePaths[index]} aria-label={`Explore ${service.name}`}><img src={serviceImages[index]} alt="" loading="lazy" /></Link><span>{service.icon}</span><h3>{service.name}</h3><p>{service.detail}</p><Link className="service-card-explore" to={servicePaths[index]}>Explore <ArrowRight size={16} /></Link></motion.article>)}</div></section>

    <section className="experience home-experience"><div className="experience-image"><img src={treatmentImage} alt="Calm spa treatment room" loading="lazy" /></div><div className="experience-copy"><p className="eyebrow">The Alines experience</p><h2>Take the time<br />you <em>need.</em></h2><p>Step into a calm, welcoming space designed to help you reset. We pair skilled technique with quality products and genuinely attentive service.</p><Link to="/about" className="text-link">Discover our approach <span>→</span></Link></div></section>
  </>
}
