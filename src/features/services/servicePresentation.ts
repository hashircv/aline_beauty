import beautyImage from '../../assets/service-beauty.png'
import facialImage from '../../assets/service-facial.png'
import hairImage from '../../assets/service-hair.png'
import headMassageImage from '../../assets/service-head-massage.png'
import massageImage from '../../assets/service-massage.png'
import nailsImage from '../../assets/service-nails.png'
import backMassageImage from '../../assets/service-back-massage.png'
import thaiFootReflexologyImage from '../../assets/service-thai-foot-reflexology.png'
import thaiTraditionalTherapyImage from '../../assets/service-thai-traditional-therapy.png'
import aromaTherapyImage from '../../assets/service-aroma-therapy.png'
import balineseMassageImage from '../../assets/service-balinese-massage.png'
import deepTissueMassageImage from '../../assets/service-deep-tissue-massage.png'
import swedishMassageImage from '../../assets/service-swedish-massage.png'
import coupleMassageImage from '../../assets/service-couple-massage.png'
import aromaSpiritImage from '../../assets/service-aroma-spirit.png'
import signatureBodyPolishingImage from '../../assets/service-signature-body-polishing.png'
import thaiReflexologyImage from '../../assets/service-thai-reflexology.png'
import bespokeMassageImage from '../../assets/service-bespoke-massage.png'
import earCandlingConsultationImage from '../../assets/service-ear-candling-consultation.png'
import acneFacialImage from '../../assets/service-acne-facial.png'
import sensitiveSkinFacialImage from '../../assets/service-sensitive-skin-facial.png'
import faceCleanUpImage from '../../assets/service-face-clean-up.png'
import threadingImage from '../../assets/service-threading.png'
import brighteningRitualImage from '../../assets/service-brightening-ritual.png'
import premiumWaxingImage from '../../assets/service-waxing-premium.png'
import nailArtImage from '../../assets/service-nail-art-premium.png'
import hairStylingImage from '../../assets/service-hair-styling-premium.png'

export const categoryImages = [massageImage, beautyImage, beautyImage, hairImage]

const serviceImages: Record<string, string> = {
  'Head Massage': headMassageImage,
  'Back Massage': backMassageImage,
  'Thai Foot Reflexology': thaiFootReflexologyImage,
  'Thai Traditional Therapy': thaiTraditionalTherapyImage,
  'Aroma Therapy': aromaTherapyImage,
  'Balinese Massage': balineseMassageImage,
  'Deep Tissue Massage': deepTissueMassageImage,
  'Swedish Massage': swedishMassageImage,
  'Couple Massage': coupleMassageImage,
  'Aroma Spirit': aromaSpiritImage,
  "Aline's Signature Body Polishing": signatureBodyPolishingImage,
  'Thai Reflexology': thaiReflexologyImage,
  'Aromatherapy / Swedish / Balinese / Deep Tissue': bespokeMassageImage,
  'Ear Candling': earCandlingConsultationImage,
  'Acne (Dark Spot) Facial â€“ O3': acneFacialImage,
  'Sensitive Skin Facial â€“ O3': sensitiveSkinFacialImage,
  'Face Clean Up â€“ O3': faceCleanUpImage,
  'Full Face Threading': threadingImage,
  'Eyebrow Threading': threadingImage,
  'Forehead Threading': threadingImage,
  'Chin Threading': threadingImage,
  'Upper Lip Threading': threadingImage,
  'Side Lock': threadingImage,
  'Nail Art': nailArtImage,
  'Gel Polish': nailArtImage,
  'Gel Polish Removal': nailArtImage,
  'Nail Extension': nailArtImage,
  'Nail Shaping': nailArtImage,
  'French Gel Polish': nailArtImage,
  'Ombre Nails': nailArtImage,
  'Cat Eye Gel Polish': nailArtImage,
  'Hair Styling': hairStylingImage,
  'Paddle Dry': hairStylingImage,
}

export function imageForService(service: string, categoryIndex: number) {
  const specificImage = serviceImages[service]
  if (specificImage) return specificImage

  const name = service.toLowerCase()
  if (name.includes('bleach')) return brighteningRitualImage
  if (name.includes('facial') || name.includes('clean up') || name.includes('threading') || name.includes('bleach')) return facialImage
  if (name.includes('wax')) return premiumWaxingImage
  if (name.includes('nail') || name.includes('manicure') || name.includes('pedicure')) return nailsImage
  if (name.includes('hair') || name.includes('beard') || name.includes('paddle')) return hairImage
  return categoryImages[categoryIndex]
}
