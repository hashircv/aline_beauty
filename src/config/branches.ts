import type { Branch } from '../types/branch'

export const branches: Record<Branch['id'], Branch> = {
  goa: {
    id: 'goa', name: 'Alines Beauty Care & Spa', shortName: 'Candolim, Goa',
    phone: '+917774050011', whatsapp: '917774050011', email: 'candolim@alinesme.com',
    address: 'Ground Floor, Seamist Building, Lane 1, Near ITC Fortune Hotel, Bamon Waddo, Candolim, Goa 403515',
    hours: 'Open daily · contact us for appointment times', coordinates: { latitude: 15.51114, longitude: 73.769699 },
  },
  mumbai: {
    id: 'mumbai', name: 'Alines Beauty Care & Spa', shortName: 'Andheri East, Mumbai, Maharashtra',
    phone: '+919767060000', whatsapp: '919767060000', email: 'mumbai@alinesme.com',
    address: 'Near Kanakia Rainforest, Police Camp, Tata Hills Road, Marol Maroshi Rd, Bhavani Nagar, Marol, Andheri East, Mumbai 400059',
    hours: 'Mon–Thu: 10 AM–2 PM · Fri: 3 PM–7 AM', coordinates: { latitude: 19.122853, longitude: 72.883855 },
  },
}

export const sharedServices = [
  { name: 'Signature Massages', detail: 'Aroma, Swedish, Balinese and deep-tissue therapies', icon: '01' },
  { name: 'Beauty Rituals', detail: 'Facials, clean-ups, waxing, manicures and pedicures', icon: '02' },
  { name: 'Hair Care', detail: 'Cut, colour, spa and restorative treatments', icon: '03' },
]

export const serviceCatalogue = [
  { category: 'Massage therapy', services: ['Head Massage', 'Back Massage', 'Thai Foot Reflexology', 'Thai Traditional Therapy', 'Aroma Therapy', 'Balinese Massage', 'Deep Tissue Massage', 'Swedish Massage', 'Couple Massage', 'Aroma Spirit', "Aline's Signature Body Polishing", 'Thai Reflexology', 'Aromatherapy / Swedish / Balinese / Deep Tissue', 'Ear Candling'] },
  { category: 'Facials & beauty care', services: ['Acne (Dark Spot) Facial – O3', 'Sensitive Skin Facial – O3', 'Face Clean Up – O3', 'Face & Neck Bleach', 'Chin Bleach', 'Upper Lip Bleach', 'Full Body Bleach', 'Full Front Bleach', 'Full Back Bleach', 'Half Front Bleach', 'Full Arms Bleach', 'Half Arms Bleach', 'Under Arms Bleach', 'Full Legs Bleach', 'Half Legs Bleach', 'Full Face Threading', 'Eyebrow Threading', 'Forehead Threading', 'Chin Threading', 'Upper Lip Threading', 'Side Lock'] },
  { category: 'Waxing & nail care', services: ['Full Body Waxing', 'Full Face Waxing', 'Upper Lip Waxing', 'Chin Waxing', 'Full Front Waxing', 'Full Back Waxing', 'Bikini Waxing', 'Full Leg Waxing', 'Half Leg Waxing', 'Full Arm Waxing', 'Half Arm Waxing', 'Under Arms Waxing', 'Pedicure', 'Manicure', 'Footlogix Pedicure Treatment', 'Footlogix Manicure Treatment', 'Nail Art', 'Gel Polish', 'Gel Polish Removal', 'Nail Extension', 'Nail Shaping', 'French Gel Polish', 'Ombre Nails', 'Cat Eye Gel Polish'] },
  { category: 'Hair care', services: ['Hair Services', 'Hair Cut', 'Hair Styling', 'Hair Wash', 'Paddle Dry', 'Hair Spa', 'Dandruff Treatment', 'Power Mix Treatment', 'Hair Smoothening', 'Hair Straightening', 'Hair Keratine', 'Hair Botox', 'L’Oréal Power Mix', 'Schwarzkopf Hair Treatment', 'Schwarzkopf Hair Spa', 'Hair Root Touch-Up', 'Hair Root Touch-Up INOA', 'Global Hair Color', 'Global Highlight', 'Beard Trimming', 'Men’s Hair Spa'] },
]

export const categorySlug = (category: string) => category.toLowerCase().replaceAll('&', 'and').replaceAll(' ', '-')
export const serviceSlug = (service: string) => service
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replaceAll('&', 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

export interface ServiceDetail { description: string; duration?: string; price?: string }
export const serviceDetails: Record<string, ServiceDetail> = {
  'Acne (Dark Spot) Facial – O3': { duration: '90 min', price: '₹3,000', description: 'A deep-cleansing facial focused on breakouts, dark spots and uneven-looking skin, finished with brightening and hydrating care.' },
  'Sensitive Skin Facial – O3': { duration: '60 min', price: '₹2,800', description: 'A calming, hydrating facial designed to gently cleanse and comfort delicate skin.' },
  'Face Clean Up – O3': { duration: '30 min', price: '₹1,500', description: 'A refreshing cleanse, exfoliation and hydration ritual for a clearer, brighter-looking complexion.' },
  'Full Body Waxing': { duration: '120 min', price: '₹3,500', description: 'Comprehensive hair removal for a smooth, polished finish.' },
  'Under Arms Waxing': { price: '₹200', description: 'A focused underarm waxing service for a smooth, fresh finish.' },
  'Half Arm Waxing': { duration: '60 min', price: '₹400', description: 'Hair removal treatment for the lower or upper arms.' },
  'Full Arm Waxing': { duration: '60 min', price: '₹500', description: 'Complete waxing treatment for both arms.' },
  'Half Leg Waxing': { duration: '60 min', price: '₹500', description: 'Hair removal treatment for the lower or upper legs.' },
  'Head Massage': { duration: '30 min', price: '₹1,000', description: 'A focused massage designed to ease everyday tension and support deep relaxation.' },
  'Back Massage': { duration: '30 min', price: '₹1,500', description: 'A targeted back treatment to help release tightness and encourage relaxation.' },
  'Thai Foot Reflexology': { duration: '45 min', price: '₹2,000', description: 'A restorative foot-focused ritual inspired by traditional Thai reflexology.' },
  'Thai Traditional Therapy': { duration: '60 min', price: '₹4,000', description: 'A traditional Thai bodywork experience focused on movement, stretching and relaxation.' },
  'Aroma Therapy': { duration: '60 min', price: '₹2,800', description: 'A soothing massage enriched with aromatic oils to calm body and mind.' },
  'Balinese Massage': { duration: '60 min', price: '₹3,000', description: 'A deeply relaxing full-body massage inspired by Balinese techniques.' },
  'Deep Tissue Massage': { duration: '60 min', price: '₹3,200', description: 'A focused therapeutic massage for areas that feel particularly tense.' },
  'Swedish Massage': { duration: '60 min', price: '₹2,800', description: 'A classic full-body massage using flowing strokes for restorative relaxation.' },
  'Pedicure': { description: 'A complete foot-care ritual with exfoliation, nourishment, massage, nail shaping and polish.' },
  'Manicure': { description: 'A hand-care ritual with cleansing, exfoliation, moisturising, nail shaping and polish.' },
  'Hair Services': { description: 'Cutting, styling and hair-care options tailored around your preferred look and routine.' },
  "Aline's Signature Body Polishing": { description: 'A full-body exfoliation and moisturising ritual to leave skin feeling smooth and refreshed.' },
  'Couple Massage': { description: 'A shared massage experience created for two people to relax together.' },
  'Aroma Spirit': { description: 'A signature aromatherapy experience combining carefully chosen oils with relaxing massage techniques.' },
  'Ear Candling': { description: 'Availability is subject to an in-person consultation with the branch team.' },
}

export function serviceDetailFor(service: string, category: string): ServiceDetail {
  const publishedDetail = serviceDetails[service]
  if (publishedDetail) return publishedDetail

  const name = service.toLowerCase()
  const area = service.replace(/\b(full|half|under|upper|face|body|front|back|arms?|legs?|chin|lip|bikini)\b/gi, (word) => word.toLowerCase()).replace(/\s+(waxing|bleach|threading)$/i, '').trim()

  if (name.includes('bleach')) return { description: `A focused brightening ritual for ${area || 'the chosen area'}, prepared to leave the skin looking refreshed and even-toned.` }
  if (name.includes('threading') || service === 'Side Lock') return { description: `A precise hair-shaping appointment for ${area || 'the selected facial area'}, tailored for a clean, refined finish.` }
  if (name.includes('waxing')) return { description: `A professional waxing service for ${area || 'the selected area'}, planned for a smooth, polished result and your comfort.` }
  if (name.includes('pedicure')) return { description: 'A restorative foot-care ritual with exfoliation, nourishment, massage, nail shaping and polish options.' }
  if (name.includes('manicure')) return { description: 'A considered hand-care ritual with cleansing, exfoliation, moisturising, nail shaping and polish options.' }
  if (name.includes('nail') || name.includes('gel') || name.includes('ombre') || name.includes('cat eye')) return { description: `A detail-led nail appointment for ${service.toLowerCase()}, finished with guidance from the Alines team.` }
  if (name.includes('hair cut')) return { description: 'A consultation-led cut shaped around your preferred look, hair texture and everyday routine.' }
  if (name.includes('hair styling') || name.includes('paddle dry') || name.includes('hair wash')) return { description: `A professional ${service.toLowerCase()} appointment to refresh and finish your preferred look.` }
  if (name.includes('hair spa') || name.includes('treatment') || name.includes('power mix') || name.includes('botox') || name.includes('keratine')) return { description: `A restorative ${service.toLowerCase()} appointment, selected with the team around your hair’s current needs.` }
  if (name.includes('smoothening') || name.includes('straightening')) return { description: `A consultation-led ${service.toLowerCase()} service, with the team confirming suitability before your appointment.` }
  if (name.includes('color') || name.includes('colour') || name.includes('highlight') || name.includes('touch-up')) return { description: `A personalised ${service.toLowerCase()} service, planned around your colour history and desired finish.` }
  if (name.includes('beard')) return { description: 'A tidy, precise beard grooming appointment tailored to your preferred shape and finish.' }
  if (name.includes('massage')) return { description: `A considered ${service.toLowerCase()} experience, tailored with the Alines team for a calm, restorative visit.` }
  return { description: `A personalised ${category.toLowerCase()} appointment, planned with the Alines team around your preferences.` }
}
