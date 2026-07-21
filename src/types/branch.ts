export type BranchId = 'goa' | 'mumbai'

export interface Branch {
  id: BranchId
  name: string
  shortName: string
  phone: string
  whatsapp: string
  email: string
  address: string
  hours: string
  coordinates: { latitude: number; longitude: number }
}
