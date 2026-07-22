import { Mail, MapPin, Phone } from 'lucide-react'
import { HeroBrandLine } from '../components/common/HeroBrandLine'
import { useBranch } from '../features/branch/BranchContext'

const map = (lat: number, lng: number) => `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed`

export default function ContactPage() { const { branch, branches, selectBranch } = useBranch(); if (!branch) return null; return <><section className="page-hero section"><HeroBrandLine /><p className="eyebrow">Contact & locations</p><h1>Find your<br /><em>nearest pause.</em></h1><p>Choose a location to call, message or send an enquiry to the right team.</p></section><section className="locations section"><div className="location-grid">{branches.map((item) => <article className={item.id === branch.id ? 'location-card selected' : 'location-card'} key={item.id}><div className="location-card-title"><div><p>{item.name}</p><h3>{item.shortName}</h3></div><button onClick={() => selectBranch(item.id)}>{item.id === branch.id ? 'Selected' : 'Select'}</button></div><iframe title={`Map for ${item.shortName}`} loading="lazy" src={map(item.coordinates.latitude, item.coordinates.longitude)} /><address><MapPin size={15} />{item.address}</address><a href={`tel:${item.phone}`}><Phone size={15} />{item.phone}</a><a href={`mailto:${item.email}`}><Mail size={15} />{item.email}</a></article>)}</div></section></> }
