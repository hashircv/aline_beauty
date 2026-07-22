import { Link } from 'react-router-dom'
import { HeroBrandLine } from '../components/common/HeroBrandLine'
import { categorySlug, serviceCatalogue } from '../config/branches'
import { categoryImages } from '../features/services/servicePresentation'

export default function ServicesPage() { return <><section className="page-hero section"><HeroBrandLine /><p className="eyebrow">The service menu</p><h1>Care, chosen<br /><em>by you.</em></h1><p>Choose a category to explore its treatments, descriptions and published prices.</p></section><section className="category-cards section">{serviceCatalogue.map((group, index) => <Link to={`/services/${categorySlug(group.category)}`} key={group.category}><img src={categoryImages[index]} alt="" loading="lazy" /><span>{group.services.length} services</span><h2>{group.category}</h2><b>Explore →</b></Link>)}</section></> }
