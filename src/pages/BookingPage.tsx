import { EnquiryForm } from '../features/contact/EnquiryForm'
import { useBranch } from '../features/branch/BranchContext'
export default function BookingPage() { const { branch } = useBranch(); if (!branch) return null; return <section className="booking-page"><div><p className="eyebrow">Book or enquire</p><h1>Your time<br/><em>starts here.</em></h1><p>Tell the {branch.shortName} team what you have in mind. We’ll help find the right service and time.</p></div><EnquiryForm /></section> }
