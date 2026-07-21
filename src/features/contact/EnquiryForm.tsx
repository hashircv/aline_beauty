import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useBranch } from '../branch/BranchContext'
import { useSearchParams } from 'react-router-dom'

const enquirySchema = z.object({ name: z.string().min(2, 'Please enter your name'), phone: z.string().min(8, 'Please enter a valid phone number'), service: z.string().min(1, 'Please select a service') })
type Enquiry = z.infer<typeof enquirySchema>

export function EnquiryForm() {
  const { branch } = useBranch()
  const [searchParams] = useSearchParams()
  const selectedService = searchParams.get('service') ?? ''
  if (!branch) return null
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema), defaultValues: { service: selectedService } })
  const submit = (data: Enquiry) => { window.open(`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(`Hello, I am ${data.name}. I would like to enquire about ${data.service}. My phone: ${data.phone}.`)}`, '_blank', 'noopener,noreferrer') }
  if (isSubmitSuccessful) return <p className="form-success" role="status">Thank you. Your enquiry has been prepared for {branch.shortName}.</p>
  return <form className="enquiry-form" onSubmit={handleSubmit(submit)} noValidate>
    <label>Name<input {...register('name')} placeholder="Your name" />{errors.name && <span>{errors.name.message}</span>}</label>
    <label>Phone<input {...register('phone')} inputMode="tel" placeholder="Mobile number" />{errors.phone && <span>{errors.phone.message}</span>}</label>
    <label>Interested in<select {...register('service')}><option value="" disabled>Select a service</option>{selectedService && <option value={selectedService}>{selectedService}</option>}<option>Massage therapy</option><option>Beauty care</option><option>Hair care</option><option>Other</option></select>{errors.service && <span>{errors.service.message}</span>}</label>
    <button className="button button-dark" type="submit">Send enquiry</button>
  </form>
}
