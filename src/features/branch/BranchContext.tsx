import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { branches } from '../../config/branches'
import type { Branch, BranchId } from '../../types/branch'

interface BranchContextValue { branch: Branch | null; branches: Branch[]; selectBranch: (id: BranchId) => void }
const BranchContext = createContext<BranchContextValue | null>(null)

export function BranchProvider({ children }: { children: ReactNode }) {
  const [branchId, setBranchId] = useState<BranchId | null>(() => {
    const stored = localStorage.getItem('alines-branch') as BranchId | null
    return stored && branches[stored] ? stored : 'goa'
  })
  useEffect(() => { if (branchId) localStorage.setItem('alines-branch', branchId) }, [branchId])
  const value = useMemo(() => ({ branch: branchId ? branches[branchId] : null, branches: Object.values(branches), selectBranch: setBranchId }), [branchId])
  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>
}

export function useBranch() {
  const context = useContext(BranchContext)
  if (!context) throw new Error('useBranch must be used within BranchProvider')
  return context
}
