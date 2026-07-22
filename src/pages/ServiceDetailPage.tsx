import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { categorySlug, serviceCatalogue, serviceDetailFor, serviceSlug } from '../config/branches'
import { imageForService } from '../features/services/servicePresentation'
import { HeroBrandLine } from '../components/common/HeroBrandLine'

export default function ServiceDetailPage() {
  const { categorySlug: categoryParam, serviceSlug: serviceParam } = useParams()
  const categoryIndex = serviceCatalogue.findIndex((group) => categorySlug(group.category) === categoryParam)
  const group = serviceCatalogue[categoryIndex]
  const service = group?.services.find((item) => serviceSlug(item) === serviceParam)

  if (!group || !service) return <Navigate to="/services" replace />

  const detail = serviceDetailFor(service, group.category)
  const serviceUrl = `/services/${categorySlug(group.category)}/${serviceSlug(service)}`
  const bookingUrl = `/book?service=${encodeURIComponent(service)}`

  return <>
    <section className="service-detail-hero">
      <img src={imageForService(service, categoryIndex)} alt={`${service} treatment`} />
      <div className="service-detail-shade" />
      <div className="service-detail-content section">
        <Link to={`/services/${categorySlug(group.category)}`} className="back-link" aria-label={`Back to ${group.category}`}><ArrowLeft size={15} aria-hidden="true" /><span>{group.category}</span></Link><HeroBrandLine />
        <p className="eyebrow">{group.category}</p>
        <h1>{service}</h1>
        <p>{detail.description}</p>
        <Link to={bookingUrl} className="button button-light">Enquire about this service</Link>
      </div>
    </section>

    <section className="service-detail-body section">
      <div>
        <p className="eyebrow">About this treatment</p>
        <h2>{service}<br /><em>at Alines.</em></h2>
        <p>{detail.description} The team will confirm suitability, timing and the final treatment plan with you before your visit.</p>
      </div>
      <dl className="service-facts">
        <div><dt>Category</dt><dd>{group.category}</dd></div>
        {detail.duration && <div><dt>Duration</dt><dd>{detail.duration}</dd></div>}
        {detail.price && <div><dt>From</dt><dd>{detail.price}</dd></div>}
        <div><dt>Available at</dt><dd>Goa and Mumbai</dd></div>
      </dl>
    </section>

    <section className="related-services section">
      <p className="eyebrow">Explore more</p>
      <h2>More from <em>{group.category}.</em></h2>
      <div>
        {group.services.filter((item) => item !== service).slice(0, 3).map((item) => (
          <Link key={item} to={`/services/${categorySlug(group.category)}/${serviceSlug(item)}`}>
            <img src={imageForService(item, categoryIndex)} alt={`${item} treatment`} loading="lazy" />
            <span>{group.category}</span><b>{item}</b><small>View details →</small>
          </Link>
        ))}
      </div>
      <Link to={serviceUrl.replace(`/${serviceSlug(service)}`, '')} className="text-link">View all treatments <span>→</span></Link>
    </section>
  </>
}
