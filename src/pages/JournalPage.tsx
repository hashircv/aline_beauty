import heroImage from '../assets/spa-hero.png'
import treatmentImage from '../assets/spa-treatment.png'
import beautyImage from '../assets/service-beauty.png'
import massageImage from '../assets/service-massage.png'
import { HeroBrandLine } from '../components/common/HeroBrandLine'

const posts = [
  { title: 'Winter Self-Care Rituals', category: 'Rituals', read: '4 min read', image: beautyImage },
  { title: 'Christmas in Goa — Relax, Rejuvenate & Recharge', category: 'Goa guide', read: '5 min read', image: heroImage },
  { title: 'Winter Wellness: Why This Is the Perfect Time for a Massage', category: 'Wellbeing', read: '4 min read', image: massageImage },
  { title: 'The Insider’s Guide to the Best Spa & Massage', category: 'Wellbeing', read: '6 min read', image: treatmentImage },
  { title: 'A Wellness Day: Your Guide to Relaxing, Recharging & Reconnecting', category: 'Rituals', read: '5 min read', image: beautyImage },
  { title: 'Why a Seasonal Spa Day Is a Self-Care Investment', category: 'Wellbeing', read: '3 min read', image: heroImage },
]

export default function JournalPage() { return <><section className="page-hero section"><HeroBrandLine /><p className="eyebrow">Journal</p><h1>Wellness, in<br /><em>every season.</em></h1><p>Ideas, rituals and local inspiration for feeling your best.</p></section><section className="journal-list section"><div className="journal-heading"><p className="eyebrow">Latest notes</p><p>Simple ways to make more space for your wellbeing.</p></div><div className="journal-grid">{posts.map((post, index) => <article key={post.title}><img src={post.image} alt="" loading="lazy" /><div><span>{String(index + 1).padStart(2, '0')} · {post.category}</span><h2>{post.title}</h2><p>{post.read}</p><small className="journal-read">Journal note <b>→</b></small></div></article>)}</div></section></> }
