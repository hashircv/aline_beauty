import { MapPin, MessageCircle, Phone, X } from 'lucide-react'
import type { Branch } from '../../types/branch'
import { useBranch } from './BranchContext'

export type ContactAction = 'call' | 'whatsapp'

interface BranchActionDialogProps {
  action: ContactAction | null
  onClose: () => void
}

export function BranchActionDialog({ action, onClose }: BranchActionDialogProps) {
  const { branches, selectBranch } = useBranch()
  if (!action) return null

  const connect = (branch: Branch) => {
    selectBranch(branch.id)
    if (action === 'call') window.location.href = `tel:${branch.phone}`
    else window.open(`https://wa.me/${branch.whatsapp}`, '_blank', 'noopener,noreferrer')
    onClose()
  }

  const label = action === 'call' ? 'Call' : 'WhatsApp'
  const Icon = action === 'call' ? Phone : MessageCircle
  return <div className="branch-action-backdrop" role="presentation" onMouseDown={onClose}>
    <section className="branch-action-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-location-title" onMouseDown={(event) => event.stopPropagation()}>
      <button className="dialog-close" onClick={onClose} aria-label="Close location picker"><X size={18} /></button>
      <Icon size={22} /><p className="eyebrow">Choose your location</p><h2 id="contact-location-title">Where would you like to <em>{label.toLowerCase()}?</em></h2>
      <p>Select a branch and we’ll connect you with its team.</p>
      <div className="branch-action-options">
        {branches.map((branch) => <button key={branch.id} onClick={() => connect(branch)}><MapPin size={17} /><span><b>{branch.shortName}</b><small>{branch.phone}</small></span><em>{label} →</em></button>)}
      </div>
    </section>
  </div>
}
