import { Link } from 'react-router-dom'

export default function OffersPage() {
  return <><section className="page-hero section"><p className="eyebrow">Offers & seasonal rituals</p><h1>A little more<br /><em>time for you.</em></h1><p>Explore seasonal rituals and occasion-led beauty care. The branch team will confirm current availability and offer details before your visit.</p></section><section className="offers-section section"><article><p className="eyebrow">Bridal & occasion care</p><h2>Prepare at your<br /><em>own pace.</em></h2><p>For bridal makeup, beauty preparation and group requirements, share your plans with the team for a tailored recommendation.</p><Link to="/book" className="button button-dark">Enquire about an offer</Link></article><aside><span>01</span><p>Seasonal offers and appointments are confirmed directly with your chosen branch, so you always receive the right current information.</p></aside></section></>
}
