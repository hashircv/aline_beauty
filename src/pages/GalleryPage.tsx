import heroImage from '../assets/spa-hero.png'
import treatmentImage from '../assets/spa-treatment.png'
import beautyImage from '../assets/service-beauty.png'
import { HeroBrandLine } from '../components/common/HeroBrandLine'

export default function GalleryPage() { return <><section className="page-hero section"><HeroBrandLine /><p className="eyebrow">Gallery</p><h1>Spaces made<br /><em>for slowing down.</em></h1><p>A glimpse into the calm, warmth and detail behind the Alines experience.</p></section><section className="gallery section"><img src={heroImage} alt="Warm spa bath setting" /><img src={treatmentImage} alt="Relaxing treatment room" /><img src={beautyImage} alt="Spa oils and towels" /><div><p>Quiet rooms. Gentle light. Thoughtful care.</p></div></section></> }
