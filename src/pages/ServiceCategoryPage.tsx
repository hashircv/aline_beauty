import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { categorySlug, serviceCatalogue, serviceDetailFor, serviceSlug } from '../config/branches'
import { imageForService } from '../features/services/servicePresentation'
import { HeroBrandLine } from '../components/common/HeroBrandLine'

export default function ServiceCategoryPage() {
  const navigate = useNavigate()
  const { categorySlug: slug } = useParams()
  const categoryIndex = serviceCatalogue.findIndex((group) => categorySlug(group.category) === slug)
  if (categoryIndex < 0) return <Navigate to="/services" replace />

  const group = serviceCatalogue[categoryIndex]
  return <>
    <section className="category-hero section">
      <Link to="/services" className="back-link" aria-label="Back to all services"><ArrowLeft size={15} aria-hidden="true" /><span>All services</span></Link><HeroBrandLine />
      <p className="eyebrow">{group.services.length} treatments</p>
      <h1>{group.category}</h1>
      <p>Explore the details below, then send an enquiry to arrange your personalised visit.</p>
    </section>
    <section className="category-menu section">
      <div className="service-card-grid">
        {group.services.map((service) => {
          const detail = serviceDetailFor(service, group.category)
          const detailUrl = `/services/${categorySlug(group.category)}/${serviceSlug(service)}`
          return <article className="service-menu-card card-clickable" key={service} role="link" tabIndex={0} onClick={() => navigate(detailUrl)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigate(detailUrl) } }}>
            <Link to={detailUrl} aria-label={`View ${service} details`}><img src={imageForService(service, categoryIndex)} alt={`${service} treatment`} loading="lazy" /></Link>
            <div><span>{group.category}</span><h3>{service}</h3><p>{detail.description}</p><dl>{detail.duration && <div><dt>Duration</dt><dd>{detail.duration}</dd></div>}{detail.price && <div><dt>From</dt><dd>{detail.price}</dd></div>}<div><dt>Details</dt><dd>View treatment</dd></div></dl><Link to={detailUrl}>View details <b>→</b></Link></div>
          </article>
        })}
      </div>
    </section>
  </>
}
